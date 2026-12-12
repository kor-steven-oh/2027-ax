# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright>=1.51,<2"]
# ///
"""Render the ver2 timelines with the original soundtracks. uv run export.py [1 2 3]"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import subprocess
import sys
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright

folder = Path(__file__).resolve().parent
titles = ["showreel", "never-static", "ax-identity"]
audio = ["motion-graphics/", "motion-graphics-02/assets/", "motion-graphics-03/assets/"]
posters = [5.92, .95, .2]
stills = [3.06, 7.6, .84]


class Capture(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *_):
        pass

    def do_POST(self):
        if self.path != f"/frame/{self.server.frame}":
            self.send_error(400)
            return
        data = self.rfile.read(int(self.headers["Content-Length"]))
        assert data.startswith(b"\x89PNG")
        self.server.encoder.stdin.write(data)
        self.server.frame += 1
        if self.server.frame % 150 == 0:
            print(self.server.frame, flush=True)
        self.send_response(204)
        self.end_headers()


def export(browser, server, tmp, i):
    page = browser.new_page()
    page.on("requestfailed", lambda r: print(r.url, r.failure, flush=True))
    page.goto(f"http://127.0.0.1:{server.server_port}/ver2/src/render.html#{i+1}")
    page.evaluate("ready")
    count = page.evaluate("lengths[index]")
    assert page.evaluate("[canvas.width,canvas.height]") == [1920, 1080]
    source = folder.parent / audio[i] / "soundtrack.m4a"
    out = tmp / (titles[i]+".mp4")
    print(out.name, count, "frames", flush=True)
    cmd = [
        "ffmpeg", "-v", "error", "-f", "image2pipe", "-framerate", "60",
        "-vcodec", "png", "-i", "-", "-i", str(source), "-map", "0:v", "-map", "1:a",
        "-vf", "scale=out_color_matrix=bt709,setsar=1", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-c:v", "libx264", "-threads", "6", "-preset", "fast", "-crf", "14", "-g", "60",
        "-c:a", "copy", "-t", str(count/60), "-movflags", "+faststart", str(out),
    ]
    server.frame = 0
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as server.encoder:
        page.evaluate("""async count => {
            for(let n=0;n<count;n++) {
                draw(n);
                const body=Uint8Array.fromBase64(canvas.toDataURL().split(",")[1]);
                const response=await fetch('/frame/'+n,{method:'POST',body});
                if(!response.ok) throw Error('Frame '+n);
            }
        }""", count)
        server.encoder.stdin.close()
        if server.encoder.wait():
            raise RuntimeError("Encoding failed")
    page.close()
    info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-show_streams", "-of", "json", str(out)
    ]))
    video, sound = info["streams"]
    assert int(video["nb_frames"]) == server.frame == count
    assert (video["width"], video["height"], video["r_frame_rate"]) == (1920, 1080, "60/1")
    assert sound["codec_name"] == "aac" and abs(float(sound["duration"])-count/60) < .04
    for seconds, suffix, width in [(posters[i], ".jpg", 1920), (stills[i], "-still.jpg", 800)]:
        cover = tmp / (out.stem + suffix)
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(seconds), "-i", str(out),
                        "-vf", f"scale={width}:-2", "-frames:v", "1", "-q:v", "2", str(cover)], check=True)
        cover.replace(folder / cover.name)
    out.replace(folder / out.name)
    print("Verified", out.name, flush=True)


if __name__ == "__main__":
    selection = sys.argv[1:] or ["1", "2", "3"]
    if not set(selection) <= {"1", "2", "3"}:
        sys.exit("Usage: uv run export.py [1 2 3]")
    with sync_playwright() as pw, TemporaryDirectory(dir=folder) as tmp, ThreadingHTTPServer(
        ("127.0.0.1", 0), partial(Capture, directory=folder.parent)
    ) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        args = ["--enable-gpu", "--ignore-gpu-blocklist"]
        if sys.platform == "darwin":
            args.append("--use-angle=metal")
        browser = pw.chromium.launch(channel="chrome", args=args)
        try:
            for choice in selection:
                export(browser, server, Path(tmp), int(choice)-1)
        finally:
            browser.close()
            server.shutdown()
