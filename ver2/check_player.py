# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright>=1.51,<2"]
# ///
"""Exercise the offline player in Chrome and verify the delivered media."""
import json
from pathlib import Path
from subprocess import check_output
from playwright.sync_api import sync_playwright

folder = Path(__file__).resolve().parent


def verify_media(path, frames, original):
    data = json.loads(check_output(["ffprobe", "-v", "error", "-show_streams",
                                    "-of", "json", str(path)]))
    video, audio = data["streams"]
    assert (video["width"], video["height"], video["r_frame_rate"]) == (1920, 1080, "60/1")
    assert int(video["nb_frames"]) == frames and video["codec_name"] == "h264"
    assert audio["codec_name"] == "aac" and abs(float(audio["duration"]) - frames/60) < .04
    def pcm_hash(source):
        return check_output(["ffmpeg", "-v", "error", "-i", str(source), "-vn",
                             "-c:a", "pcm_s16le", "-f", "hash", "-"])
    assert pcm_hash(path) == pcm_hash(original)


with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", args=["--autoplay-policy=user-gesture-required"])
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto((folder / "index.html").as_uri())
    page.wait_for_function("video.readyState >= 1")
    assert page.evaluate("video.paused && !video.muted && !$('#cover').hidden")
    page.locator("#cover").click()
    page.wait_for_function("video.currentTime>.17 && !video.paused")
    page.locator("#play").click()
    for i, source in enumerate(["motion-graphics", "motion-graphics-02/assets", "motion-graphics-03/assets"]):
        if i:
            page.locator(".film").nth(i).click()
            page.wait_for_function("video.currentTime>.1 && !video.paused")
            page.locator("#play").click()
        file, count, chapters = page.evaluate("[films[active].file,films[active].frames,films[active].chapters]")
        verify_media(folder / (file+".mp4"), count, folder.parent / source / "soundtrack.m4a")
        assert page.locator("#download").get_attribute("href") == file+".mp4"
        for n, _ in chapters:
            page.locator("#chapter").select_option(str(n))
            page.wait_for_function("n=>!video.seeking && position()===n && +chapter.value===n", arg=n)
        page.locator("#step").click()
        page.wait_for_function("n=>!video.seeking && position()===n+1", arg=n)
        page.locator("#back").click()
        page.wait_for_function("n=>!video.seeking && position()===n", arg=n)
        page.keyboard.press("m")
        assert page.evaluate("video.muted")
        page.keyboard.press("m")
        page.select_option("#rate", ".5")
        assert page.evaluate("!video.muted && video.playbackRate===.5")
        page.select_option("#rate", "1")
        print(file, count, "frames and original audio verified")
    page.locator("#full").click()
    page.wait_for_function("!!document.fullscreenElement")
    page.keyboard.press("f")
    page.wait_for_function("!document.fullscreenElement")
    page.locator("#continuous").click()
    page.locator(".film").first.click()
    page.wait_for_function("!video.paused && video.readyState>=2")
    page.evaluate("jump(2094)")
    page.wait_for_function("active===0 && video.ended")
    page.locator("#cover").click()
    page.wait_for_function("!video.paused && video.currentTime<1")
    page.locator("#continuous").click()
    for i in range(3):
        page.wait_for_function("i=>active===i && !video.paused && video.currentTime>.1", arg=i)
        page.evaluate("jump(films[active].frames-7)")
    page.wait_for_function("video.ended && !$('#cover').hidden")
    for width, height in [(320, 680), (390, 844), (1024, 720), (1440, 900)]:
        page.set_viewport_size({"width":width, "height":height})
        assert page.evaluate("document.body.scrollWidth<=innerWidth")
    assert not errors and not page.locator("#error").text_content(), errors
    print("Player, chapters, replay and playlist verified")
    browser.close()
