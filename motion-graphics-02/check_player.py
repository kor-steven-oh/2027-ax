# /// script
# requires-python = ">=3.11"
# dependencies = ["playwright>=1.51,<2"]
# ///
"""Smoke-test the local showreel player with a browser that requires a play gesture."""
from pathlib import Path

from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="chrome", args=["--autoplay-policy=user-gesture-required"])
    page = browser.new_page(viewport={"width": 390, "height": 844})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(Path(__file__).with_name("index.html").resolve().as_uri())
    page.wait_for_function("!play.disabled")
    assert page.evaluate("!audio.muted && audio.volume > 0 && audio.paused")
    assert page.evaluate("document.body.scrollWidth <= innerWidth")
    page.locator("#cover").click()
    page.wait_for_function("audio.currentTime > 0.12 && !audio.paused")
    page.locator("#play").click()
    for i in range(7):
        page.locator("#chapter").select_option(str(i))
        page.wait_for_function("i => lastChapter === i && audio.paused", arg=i)
    frame = page.evaluate("lastFrame")
    page.locator("#next").click()
    assert page.evaluate("lastFrame") == frame + 1
    page.locator("#back").click()
    assert page.evaluate("lastFrame") == frame
    # The central guides arrive before the construction notes in the upper left.
    assert page.evaluate("""() => {
        canvas.width = canvas.width; // Clear the prior file:// photo before sampling the vector-only ending.
        function sample(frame) {
            drawReel(frame / fps);
            const region = (x, y, w, h) => {
                const pixels = ctx.getImageData(x, y, w, h).data;
                let bright = 0;
                for (let i = 1; i < pixels.length; i += 4) bright += pixels[i] > 90;
                return bright;
            };
            return [region(850, 360, 12, 24), region(138, 180, 136, 80), region(430, 418, 240, 145), region(1140, 436, 80, 103)];
        }
        const start = sample(205), middle = sample(215), end = sample(228);
        const wiped = sample(228), writing = sample(234), finished = sample(243);
        drawReel(lastFrame / fps);
        return start[0] !== middle[0] && start[1] === middle[1] && middle[1] !== end[1]
            && middle[3] > wiped[3] && wiped[2] < writing[2]
            && writing[3] === wiped[3] && finished[3] > writing[3];
    }""")
    page.locator("#rate").select_option("1.5")
    assert page.evaluate("audio.playbackRate") == 1.5
    page.locator("#sound").click()
    assert page.evaluate("audio.muted")
    page.keyboard.press("m")
    assert not page.evaluate("audio.muted")
    page.locator("#full").click()
    page.wait_for_function("!!document.fullscreenElement")
    page.locator("#full").click()
    page.wait_for_function("!document.fullscreenElement")
    page.locator("#seek").fill("8.32")
    page.locator("#play").click()
    page.wait_for_function("audio.ended")
    assert page.evaluate("lastFrame === 269 && seek.value === '10.8'")
    page.locator("#play").click()
    page.wait_for_function("!audio.paused && audio.currentTime < 1")
    assert not errors and not page.locator("[role=alert]").text_content()
    browser.close()
    print("Player checks passed")
