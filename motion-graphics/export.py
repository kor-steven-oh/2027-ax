# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright>=1.51,<2"]
# ///
"""Render each HTML frame once, then mux the original soundtrack."""
import base64
from pathlib import Path
import subprocess
import tempfile

from playwright.sync_api import sync_playwright

folder = Path(__file__).resolve().parent
with sync_playwright() as playwright, tempfile.TemporaryDirectory(dir=folder) as work:
    browser = playwright.chromium.launch(channel='chrome', headless=True)
    page = browser.new_page(reduced_motion='reduce')
    page.goto((folder / 'index.html').as_uri())
    page.wait_for_function('!play.disabled')
    assert page.evaluate('[canvas.width, canvas.height, duration * fps]') == [1920, 1080, 1050]
    output = Path(work) / 'showreel.mp4'
    command = [
        'ffmpeg', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-vcodec', 'png',
        '-i', '-', '-i', str(folder / 'soundtrack.m4a'), '-map', '0:v', '-map', '1:a',
        '-c:v', 'libx264', '-threads', '4', '-preset', 'fast', '-crf', '13',
        '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709', '-colorspace', 'bt709',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'copy', '-t', '35',
        '-movflags', '+faststart', str(output)
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for frame in range(1050):
            url = page.evaluate("""frame => {
                drawReel(frame / fps);
                return canvas.toDataURL('image/png');
            }""", frame)
            encoder.stdin.write(base64.b64decode(url.split(',', 1)[1]))
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('Video export failed')
    output.replace(folder / 'showreel.mp4')
    browser.close()
