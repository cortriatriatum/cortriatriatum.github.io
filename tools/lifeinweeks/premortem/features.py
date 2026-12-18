import asyncio, json, urllib.parse
from playwright.async_api import async_playwright
U="http://localhost:8765/index.html"
async def main():
    fails=[]
    async with async_playwright() as p:
        b=await p.chromium.launch()
        # 1. year-first: 4 keystrokes to a personal grid; month/day refine; hint shows until day given
        ctx=await b.new_context(viewport={"width":1190,"height":773},locale="en-US"); pg=await ctx.new_page(); await pg.route("**/fonts.g*/**", lambda r: r.abort())
        await pg.goto(U); await pg.wait_for_timeout(900)
        focused=await pg.evaluate("document.activeElement.id")
        await pg.keyboard.type("1988"); await pg.wait_for_timeout(400)
        h1=await pg.inner_text("#h1"); hint=await pg.is_visible("#bornHint")
        await pg.select_option("#bm","3"); await pg.fill("#bd","20"); await pg.dispatch_event("#bd","input"); await pg.wait_for_timeout(400)
        h1b=await pg.inner_text("#h1"); hint2=await pg.is_visible("#bornHint"); url=pg.url
        print("autofocus:",focused,"| after '1988':",h1,"hint",hint,"| after Mar 20:",h1b,"hint",hint2,"|",url.split('#')[1])
        if focused!="by": fails.append("year not focused on desktop")
        if "weeks lived" not in h1: fails.append("year alone did not personalize")
        # 2. remember chip -> reload without hash -> still personalized; forget clears
        rem=await pg.is_visible("#remember"); await pg.click("#remYes"); await pg.goto(U); await pg.wait_for_timeout(900)
        h1c=await pg.inner_text("#h1"); print("remember chip",rem,"| reload, no link:",h1c)
        if "weeks lived" not in h1c: fails.append("remember did not restore")
        await pg.click("#forget"); await pg.goto("about:blank"); await pg.goto(U); await pg.wait_for_timeout(900)
        if "weeks lived" in await pg.inner_text("#h1"): fails.append("forget did not forget")
        # 3. lever appears and excludes alcohol
        me=urllib.parse.quote(json.dumps({"smoke":"cur","bmi":False,"active":False,"alcohol":False,"diet":False}))
        await pg.goto("about:blank"); await pg.goto(U+"#b=1988-03-20&me="+me); await pg.wait_for_timeout(1200)
        lv=await pg.inner_text("#leverP"); print("lever:",lv)
        if "smok" not in lv.lower(): fails.append("lever missing or not smoking for a smoker")
        await pg.screenshot(path="tools/lifeinweeks/premortem/f_desk.png"); await ctx.close()
        # 4. bonus time for an 92-year-old; Spanish
        ctx=await b.new_context(viewport={"width":1190,"height":773},locale="es-MX"); pg=await ctx.new_page(); await pg.route("**/fonts.g*/**", lambda r: r.abort())
        await pg.goto(U+"#b=1934-06-01"); await pg.wait_for_timeout(1000); print("bonus es:",(await pg.inner_text("#lede"))[-90:])
        await ctx.close()
        # 5. phone: share falls back to download when share is unavailable
        ctx=await b.new_context(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,accept_downloads=True); pg=await ctx.new_page(); await pg.route("**/fonts.g*/**", lambda r: r.abort())
        await pg.goto(U+"#y=1995"); await pg.wait_for_timeout(1000)
        async with pg.expect_download(timeout=4000) as d: await pg.click("#save")
        print("phone save ->", (await d.value).suggested_filename)
        await pg.screenshot(path="tools/lifeinweeks/premortem/f_m.png"); await ctx.close(); await b.close()
    print("FAILS:",fails)
asyncio.run(main())
