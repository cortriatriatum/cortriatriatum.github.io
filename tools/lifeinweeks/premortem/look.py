import asyncio, json, urllib.parse
from playwright.async_api import async_playwright
ME=urllib.parse.quote(json.dumps({"smoke":True,"active":True,"fit":70}))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for name,w,h,hashx,act,loc,dark in [("dark1288",1288,726,"",'hover-left',"en-US",True),("u1209me",1209,756,"#b=1988-03-20&me="+ME,None,"en-US",False),("u1209o",1209,756,"#b=1988-03-20&me="+ME,'open',"en-US",False),
                                     ("d2560",2560,1440,"#b=1960-06-01",None,"en-US",False),("m390",390,844,"#b=1995-03-20",None,"en-US",False),("ar1280",1280,800,"#b=1988-03-20",'hover-left',"ar-EG",False)]:
            ctx=await b.new_context(viewport={"width":w,"height":h},locale=loc,color_scheme="dark" if dark else "light",is_mobile=w<600,has_touch=w<600)
            pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
            await pg.route("**/fonts.g*/**", lambda r: r.abort())
            await pg.goto("http://localhost:8765/index.html"+hashx); await pg.wait_for_timeout(1400)
            tipinfo=None
            if act=='open': await pg.click("#addBtn"); await pg.wait_for_timeout(800)
            if act=='hover-left':
                bb=await (await pg.query_selector("#grid")).bounding_box()
                for (fx,fy) in [(0.003,0.01),(0.997,0.01),(0.003,0.99)]:
                    await pg.mouse.move(bb["x"]+bb["width"]*fx, bb["y"]+bb["height"]*fy); await pg.wait_for_timeout(120)
                    r=await pg.evaluate("(()=>{const r=document.getElementById('tip').getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]})()")
                    tipinfo=(tipinfo or [])+[r]
                await pg.mouse.move(bb["x"]+3, bb["y"]+bb["height"]*0.2)
            m=await pg.evaluate("[document.scrollingElement.scrollHeight,innerHeight,document.scrollingElement.scrollWidth,innerWidth]")
            print(name,m,errs[:2],"tip:",tipinfo)
            await pg.screenshot(path=f"tools/lifeinweeks/premortem/l4_{name}.png"); await ctx.close()
        await b.close()
asyncio.run(main())
