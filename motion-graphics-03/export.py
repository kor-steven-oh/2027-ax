# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright>=1.51,<2"]
# ///
"""Render each HTML frame once, then mux the original soundtrack."""
import base64
from pathlib import Path
import subprocess
import tempfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

folder = Path(__file__).resolve().parent
with sync_playwright() as playwright, tempfile.TemporaryDirectory(dir=folder) as work:
    browser = playwright.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page(reduced_motion='reduce')
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(SimpleHTTPRequestHandler, directory=folder)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            page.goto(f'http://127.0.0.1:{server.server_port}/index.html')
            page.wait_for_function('!play.disabled')
        finally:
            server.shutdown()
    assert page.evaluate('[canvas.width, canvas.height, frameCount]') == [1920, 1080, 478]
    output = Path(work) / 'ax-identity.mp4'
    command = [
        'ffmpeg', '-v', 'error', '-f', 'image2pipe', '-framerate', '60', '-vcodec', 'png',
        '-i', '-', '-i', str(folder / 'assets' / 'soundtrack.m4a'), '-map', '0:v', '-map', '1:a',
        '-c:v', 'libx264', '-threads', '4', '-preset', 'fast', '-crf', '13',
        '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709,setsar=1', '-colorspace', 'bt709',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy',
        '-movflags', '+faststart', str(output)
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        # Source is a sequence of held compositions. Render once per cut.
        cuts = page.evaluate('[...cuts, frameCount]')
        for start, end in zip(cuts, cuts[1:]):
            url = page.evaluate("""frame => {
                drawReel(frame / fps);
                return canvas.toDataURL('image/png');
            }""", start)
            png = base64.b64decode(url.split(',', 1)[1])
            for _ in range(end - start):
                encoder.stdin.write(png)
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('Video export failed')
    poster = Path(work) / 'poster.jpg'
    subprocess.run([
        'ffmpeg', '-v', 'error', '-i', str(output), '-vf', 'select=eq(n\\,434)',
        '-frames:v', '1', '-q:v', '2', str(poster)
    ], check=True)
    output.replace(folder / 'ax-identity.mp4')
    poster.replace(folder / 'assets' / 'poster.jpg')
    browser.close()
