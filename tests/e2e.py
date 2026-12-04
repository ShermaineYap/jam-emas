"""End-to-end checks against a running build.

Usage: python3 -I tests/e2e.py http://localhost:4173
Covers the normal case, a confusing case, a failure case, every triage path,
helper mode, Malay, large text, the fictional example, clearing, offline use,
keyboard-only use and automated accessibility (axe-core) on every screen.
"""
import json
import pathlib
import sys
import time

from playwright.sync_api import sync_playwright, expect

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:4173"
AXE = (pathlib.Path(__file__).resolve().parent.parent / "node_modules/axe-core/axe.min.js").read_text()

results = []


def check(name, fn):
    t = time.time()
    try:
        fn()
        results.append((name, "PASS", round(time.time() - t, 2), ""))
    except Exception as e:  # noqa: BLE001
        results.append((name, "FAIL", round(time.time() - t, 2), str(e).splitlines()[0][:200]))


def axe(page, label):
    page.add_script_tag(content=AXE)
    res = page.evaluate(
        "() => axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})"
    )
    v = [(x["id"], len(x["nodes"])) for x in res["violations"]]
    axe_log.append((label, v))
    assert not v, f"axe violations on {label}: {v}"


axe_log = []

with sync_playwright() as p:
    browser = p.chromium.launch()

    def phone():
        ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        return ctx, ctx.new_page()

    # 1. Normal case: fresh transfer, self
    def normal():
        ctx, pg = phone()
        pg.goto(BASE)
        axe(pg, "start")
        pg.get_by_role("button", name="It happened to me").click()
        axe(pg, "triage")
        pg.get_by_role("button", name="Money was transferred").click()
        axe(pg, "when")
        pg.get_by_role("button", name="Just now").click()
        steps = pg.locator("li.step").evaluate_all("els => els.map(e => e.dataset.step)")
        assert steps[0] == "call997", steps
        expect(pg.locator(".clock")).to_contain_text("Golden hour")
        tel = pg.locator("a.call-997").first.get_attribute("href")
        assert tel == "tel:997", tel
        pg.get_by_label("Which bank or e-wallet?").select_option("cimb")
        expect(pg.locator("a.call-bank").first).to_have_attribute("href", "tel:+60362047788")
        axe(pg, "plan")
        pg.get_by_role("button", name="Write what to say").first.click()
        expect(pg.locator(".script")).to_contain_text("From my bank: CIMB")
        pg.get_by_label("Amount").fill("RM500")
        pg.get_by_label("Account number it went to").fill("0000 0000 0000")
        expect(pg.locator(".script")).to_contain_text("RM500")
        axe(pg, "script")
        pg.get_by_role("button", name="Open the evidence checklist").click()
        pg.get_by_label("Transfer receipt or bank SMS").check()
        axe(pg, "evidence")
        pg.emulate_media(media="print")
        expect(pg.locator(".print-only")).to_be_visible()
        expect(pg.locator(".print-only")).to_contain_text("RM500")
        expect(pg.locator(".print-only")).to_contain_text("☑ Transfer receipt")
        pg.emulate_media(media="screen")
        ctx.close()

    check("Normal case: fresh transfer to plan, script, evidence, print", normal)

    # 2. Confusing case: not sure when, helper mode, nothing filled in
    def confusing():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="I'm helping someone").click()
        pg.get_by_role("button", name="An OTP, TAC or banking login was shared").click()
        pg.get_by_role("button", name="Not sure, skip").click()
        steps = pg.locator("li.step").evaluate_all("els => els.map(e => e.dataset.step)")
        assert steps[:2] == ["reassure", "killSwitch"], steps
        expect(pg.locator(".clock")).to_contain_text("Act now")
        expect(pg.locator("h1")).to_have_text("Help them do these, in this order")
        pg.get_by_role("button", name="Write what to say").first.click()
        script = pg.locator(".script").inner_text()
        assert "[not sure]" in script and "calling for" in script, script
        ctx.close()

    check("Confusing case: helper, unknown time, empty script", confusing)

    # 3. Failure case: over a day late, bank not listed
    def late():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="It happened to me").click()
        pg.get_by_role("button", name="Money was transferred").click()
        pg.get_by_role("button", name="More than a day ago").click()
        steps = pg.locator("li.step").evaluate_all("els => els.map(e => e.dataset.step)")
        assert steps[0] == "callBank" and "call997" in steps, steps
        expect(pg.locator(".clock")).to_contain_text("later than 24 hours")
        expect(pg.locator(".bank .hint").first).to_contain_text("back of your bank card")
        ctx.close()

    check("Failure case: more than 24 hours late, bank not listed", late)

    def app_path():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="It happened to me").click()
        pg.get_by_role("button", name="An app was installed or a link tapped").click()
        pg.get_by_role("button", name="About 15 minutes ago").click()
        steps = pg.locator("li.step").evaluate_all("els => els.map(e => e.dataset.step)")
        assert steps[0] == "disconnect", steps
        ctx.close()

    check("App/link path starts by disconnecting the phone", app_path)

    def details_path():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="It happened to me").click()
        pg.get_by_role("button", name="An IC copy or personal details were sent").click()
        pg.get_by_role("button", name="Earlier today").click()
        steps = pg.locator("li.step").evaluate_all("els => els.map(e => e.dataset.step)")
        assert steps[0] == "stopContact" and "watch" in steps, steps
        ctx.close()

    check("IC/details path has no money step first", details_path)

    def malay():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="Bahasa Melayu").click()
        expect(pg.locator("html")).to_have_attribute("lang", "ms")
        expect(pg.locator("h1")).to_have_text("Adakah seseorang baru terkena scam?")
        pg.get_by_role("button", name="Ia berlaku kepada saya").click()
        pg.get_by_role("button", name="Wang telah dipindahkan").click()
        pg.get_by_role("button", name="Baru sahaja").click()
        expect(pg.locator("li.step").first).to_contain_text("Hubungi 997 sekarang")
        axe(pg, "plan (BM)")
        ctx.close()

    check("Bahasa Melayu: whole flow and lang attribute", malay)

    def example_and_clear():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="See a fictional example").click()
        expect(pg.locator(".example-banner")).to_be_visible()
        pg.get_by_role("button", name="Write what to say").first.click()
        expect(pg.locator(".script")).to_contain_text("0000 1111 2222")
        pg.get_by_role("button", name="Back").click()
        pg.get_by_role("button", name="Clear everything").first.click()
        pg.get_by_role("button", name="Yes, clear").click()
        expect(pg.locator("h1")).to_have_text("Has someone just been scammed?")
        pg.get_by_role("button", name="It happened to me").click()
        pg.get_by_role("button", name="Money was transferred").click()
        pg.get_by_role("button", name="Just now").click()
        pg.get_by_role("button", name="Write what to say").first.click()
        assert "0000 1111 2222" not in pg.locator(".script").inner_text()
        ctx.close()

    check("Fictional example loads, and Clear everything wipes it", example_and_clear)

    def back_button():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="It happened to me").click()
        pg.get_by_role("button", name="Money was transferred").click()
        pg.go_back()
        expect(pg.locator("h1")).to_have_text("What happened?")
        ctx.close()

    check("Phone back button returns to the previous screen", back_button)

    def large_text():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.wait_for_load_state("networkidle")
        before = pg.locator("h1").evaluate("e => parseFloat(getComputedStyle(e).fontSize)")
        pg.get_by_role("button", name="Larger text").click()
        after = pg.locator("h1").evaluate("e => parseFloat(getComputedStyle(e).fontSize)")
        assert after > before * 1.15, (before, after)
        overflow = pg.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
        assert not overflow, "horizontal overflow in large text"
        ctx.close()

    check("Larger text works without sideways scrolling", large_text)

    def keyboard():
        ctx = browser.new_context(viewport={"width": 1280, "height": 900})
        pg = ctx.new_page()
        pg.goto(BASE)
        target = pg.get_by_role("button", name="It happened to me")
        for _ in range(8):
            pg.keyboard.press("Tab")
            if target.evaluate("e => e === document.activeElement"):
                break
        pg.keyboard.press("Enter")
        expect(pg.locator("h1")).to_have_text("What happened?")
        focused = pg.evaluate("() => document.activeElement.tagName")
        assert focused == "H1", focused
        ctx.close()

    check("Keyboard only: reach and press the first choice; focus moves to new heading", keyboard)

    def sources():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.get_by_role("button", name="Sources & limits").click()
        n = pg.locator("a[href^='https://']").count()
        assert n >= 15, n
        axe(pg, "sources")
        ctx.close()

    check("Sources page lists every number's source", sources)

    def offline():
        ctx, pg = phone()
        pg.goto(BASE)
        pg.wait_for_function("() => navigator.serviceWorker && navigator.serviceWorker.controller !== null || new Promise(r => navigator.serviceWorker.ready.then(() => r(true)))")
        pg.reload()
        pg.wait_for_load_state("networkidle")
        ctx.set_offline(True)
        pg.reload()
        expect(pg.locator("h1")).to_have_text("Has someone just been scammed?")
        pg.get_by_role("button", name="It happened to me").click()
        pg.get_by_role("button", name="Money was transferred").click()
        pg.get_by_role("button", name="Just now").click()
        expect(pg.locator("li.step").first).to_contain_text("Call 997 now")
        ctx.close()

    check("Works offline after the first visit", offline)

    def no_network_calls():
        ctx, pg = phone()
        outside = []
        pg.on("request", lambda r: outside.append(r.url) if not r.url.startswith(BASE) else None)
        pg.goto(BASE)
        pg.get_by_role("button", name="See a fictional example").click()
        pg.get_by_role("button", name="Write what to say").first.click()
        pg.get_by_label("Amount").fill("RM123")
        pg.wait_for_timeout(500)
        assert not outside, outside
        ctx.close()

    check("Typing a case sends no request to any other server", no_network_calls)

    def perf():
        ctx, pg = phone()
        cdp = ctx.new_cdp_session(pg)
        cdp.send("Network.enable")
        cdp.send("Network.emulateNetworkConditions", {"offline": False, "latency": 150, "downloadThroughput": 1.6e6 / 8, "uploadThroughput": 750e3 / 8})
        t = time.time()
        pg.goto(BASE)
        pg.get_by_role("button", name="It happened to me").wait_for()
        perf_log["first_usable_s_slow3g"] = round(time.time() - t, 2)
        perf_log["transfer_kb"] = round(pg.evaluate("() => performance.getEntriesByType('resource').reduce((a,r)=>a+(r.transferSize||0), performance.getEntriesByType('navigation')[0].transferSize||0)") / 1024, 1)
        ctx.close()

    perf_log = {}
    check("Loads on a slow mobile connection", perf)

    browser.close()

print(json.dumps({"results": results, "axe": axe_log, "perf": perf_log}, indent=1, ensure_ascii=False))
fails = [r for r in results if r[1] != "PASS"]
print(f"\n{len(results) - len(fails)}/{len(results)} passed")
sys.exit(1 if fails else 0)
