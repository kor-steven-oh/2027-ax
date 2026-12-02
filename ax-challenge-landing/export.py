# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow", "playwright"]
# ///
"""Render the landing montage from the original photographs at 60 fps."""
import base64
import io
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
photos = root / "assets/ax"
# (first frame, photograph number), timed to the soundtrack's attacks.
cuts = [
    (0, 1), (3, 2), (6, 3), (10, 45), (13, 4), (15, 46),
    (18, 5), (21, 47), (24, 6), (28, 48), (31, 7), (37, 49),
    (41, 9), (45, 50), (49, 10), (54, 51), (59, 11), (64, 65),
    (69, 52), (75, 12), (78, 53), (82, 13), (89, 54), (96, 14),
    (104, 55), (113, 17), (123, 56), (128, 20), (133, 57), (139, 21),
    (145, 67), (152, 58), (159, 23), (166, 59), (174, 66), (182, 26),
    (191, 60), (201, 71), (211, 27), (222, 61), (235, 62), (248, 70),
    (263, 63), (279, 72), (298, 64), (318, 68), (341, 69), (368, 31),
    (400, 32), (436, 44),
]
end = 480
# Centre of the photographed AX (fractions of source width and height).
anchors = {
    47: (.485, .438), 48: (.496, .530), 49: (.505, .438), 51: (.540, .500),
    52: (.500, .390), 53: (.500, .450), 54: (.532, .545), 55: (.480, .430),
    56: (.512, .454), 57: (.498, .397), 59: (.536, .464), 60: (.521, .422),
    62: (.516, .553), 63: (.513, .589), 64: (.462, .473), 65: (.501, .405),
    66: (.514, .290), 67: (.498, .748), 68: (.521, .474), 69: (.500, .461),
    70: (.500, .707), 71: (.468, .466), 72: (.405, .519),
}

def frame_wordmark(image, anchor):
    x, y = anchor
    # Allow a little drift and retain at least 58% of each source dimension.
    span = max(.58, min(x, 1-x, y, 1-y) / .485)
    left = min(max(0, x-span/2), 1-span)
    top = min(max(0, y-span/2), 1-span)
    w, h = image.size
    box = (w*left, h*top, w*(left+span), h*(top+span))
    return image.resize(image.size, Image.Resampling.LANCZOS, box=box)

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    page = browser.new_page()
    page.set_content('<canvas width="1600" height="900"></canvas>')
    page.add_script_tag(path=root / "billboard.js")
    url = page.evaluate("""() => {
        const canvas = document.querySelector('canvas');
        createBillboard(canvas);
        return canvas.toDataURL();
    }""")
    overlay = Image.open(io.BytesIO(base64.b64decode(url.split(",")[1]))).convert("RGBA")
    browser.close()

with TemporaryDirectory(dir=root) as work:
    output = Path(work) / "ax-match-cut.mp4"
    command = [
        "ffmpeg", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
        "-s", "1600x900", "-framerate", "60", "-i", "pipe:0",
        "-i", str(root / "assets/audio/ax-hero.m4a"), "-map", "0:v", "-map", "1:a",
        "-vf", "scale=out_color_matrix=bt709,setsar=1", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-c:v", "libx264", "-crf", "16", "-preset", "fast", "-threads", "4",
        "-c:a", "copy", "-movflags", "+faststart", str(output),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for (start, number), stop in zip(cuts, [frame for frame, _ in cuts[1:]] + [end]):
            photo, = photos.glob(f"{number:02d}-*.jpg")
            with Image.open(photo) as source:
                assert source.size == overlay.size and stop > start
                image = source.convert("RGB")
            if number == 44:
                image.paste(overlay, mask=overlay.getchannel("A"))
            if number in anchors:
                image = frame_wordmark(image, anchors[number])
            pixels = image.tobytes()
            for _ in range(stop - start):
                encoder.stdin.write(pixels)
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError("FFmpeg encoding failed")
    output.replace(root / output.name)
