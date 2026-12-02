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
    page.locator("#play").click()
    page.wait_for_function("!audio.paused && audio.currentTime < 1")
    assert not errors and not page.locator("[role=alert]").text_content()
    browser.close()
    print("Player checks passed")
