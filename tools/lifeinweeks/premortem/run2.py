"""Premortem round 2: new failure hypotheses. usage: python3 premortem/run2.py label"""
import asyncio, json, sys, time, subprocess, urllib.parse
from playwright.async_api import async_playwright
URL = "http://localhost:8765/index.html"
LANGS = ["en","es","pt","fr","de","zh","hi","ar","ru","id"]
ME = {"smoke":"cur","bmi":False,"active":True,"alcohol":None,"diet":True,"cond":"d","fit":30,"grip":40,"gait":60,"par":71}

def model_sweep(fails):
    """every country x sex x age, and random answer sets, through the model in node"""
    js = r"""
const M=require('lifeinweeks/model.js'),fs=require('fs');const idx=JSON.parse(fs.readFileSync('lifeinweeks/data/index.json'));
let bad=[],n=0;let seed=3;const R=()=>((seed=(seed*1103515245+12345)%2147483648)/2147483648);
const pick=a=>a[Math.floor(R()*a.length)];
for(const [c,name] of idx){const r=JSON.parse(fs.readFileSync('lifeinweeks/data/'+c+'.json'));
 for(const s of 'BFM') for(const age of [0,0.02,17.9,40,85,100,110,119.9]){n++;const f=M.forecast(r,s,age,2026.95);
  if(!(isFinite(f.p50)&&isFinite(f.expectedYears)&&f.p90<=f.p50&&f.p50<=f.p10&&f.p50>=age)) bad.push(['forecast',name,s,age,f.p90,f.p50,f.p10].join(' '));}}
const us=JSON.parse(fs.readFileSync('lifeinweeks/data/840.json'));
for(let i=0;i<400;i++){n++;const inp={smoke:pick([null,true,false,'q40','qlate','cur']),bmi:pick([null,true,false]),active:pick([null,true,false]),alcohol:pick([null,true,false]),diet:pick([null,true,false]),
 cond:pick([null,'','d','m','s','dm','ds','ms','dms']),fit:pick([null,1,25,50,99]),grip:pick([null,1,50,99]),gait:pick([null,1,50,99]),par:pick([null,55,82,108])};
 const L=M.lnHR(inp,null),hr=Math.exp(L.tot);const f=M.forecast(us,'B',40,2026.95,L.tot);const iv=M.interval(us,'B',40,2026.95,inp,60);
 if(!(isFinite(hr)&&hr>=0.249&&hr<=6.01&&isFinite(f.p50)&&isFinite(iv.lo)&&iv.lo<=iv.hi)) bad.push(['answers',JSON.stringify(inp),hr,f.p50,iv.lo,iv.hi].join(' '));
 // monotonic sanity: being worse on any one factor never helps
 for(const [k,better,worse] of [['smoke',true,'cur'],['fit',90,10],['grip',90,10],['gait',90,10],['par',95,60]]){
   const a=M.lnHR({...inp,[k]:better},null).tot,b=M.lnHR({...inp,[k]:worse},null).tot; if(a>b+1e-9) bad.push(['monotonic',k,JSON.stringify(inp)].join(' '));}}
console.log(JSON.stringify({n,bad:bad.slice(0,20),nbad:bad.length}));"""
    out = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True).stdout)
    for b in out["bad"]: fails.setdefault("model: " + b.split(" ")[0], []).append(b[:200])
    return out["n"]

async def page(b, fails, tag, w=390, h=844, loc="en-US", init=None, js=True, throttle=0):
    ctx = await b.new_context(viewport={"width": w, "height": h}, locale=loc, java_script_enabled=js, is_mobile=w < 600, has_touch=w < 600)
    if init: await ctx.add_init_script(init)
    pg = await ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.route("**/fonts.g*/**", lambda r: r.abort())
    if throttle:
        cdp = await ctx.new_cdp_session(pg); await cdp.send("Emulation.setCPUThrottlingRate", {"rate": throttle})
    return ctx, pg, errs

async def main():
    label = sys.argv[1] if len(sys.argv) > 1 else "r2"; fails = {}; count = 0
    def F(k, m=""): fails.setdefault(k, []).append(m[:220])
    count += model_sweep(fails)
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        # 1. every language, every viewport class: switch at runtime, look for English leftovers and labels that don't fit
        for lang in LANGS:
            for (w, h) in [(320, 600), (390, 844), (1280, 800)]:
                count += 1
                ctx, pg, errs = await page(b, fails, lang, w, h)
                await pg.goto(URL + "#b=1984-05-03&c=356&me=" + urllib.parse.quote(json.dumps(ME))); await pg.wait_for_timeout(700)
                await pg.select_option("#lang", lang); await pg.wait_for_timeout(500)
                await pg.click("#addBtn"); await pg.wait_for_timeout(450)
                for i in range(11):
                    R = await pg.evaluate("""() => {
                      const over = [...document.querySelectorAll('button, .pill, .chips button, .opts button, .seg button')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 2).map(e => e.textContent.trim().slice(0, 24));
                      const off = [...document.querySelectorAll('#drawer .card')].filter(c => Math.abs(c.getBoundingClientRect().left - document.getElementById('deck').getBoundingClientRect().left) < 5)
                        .flatMap(c => [...c.querySelectorAll('button,input')]).filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).map(e => e.textContent.trim().slice(0, 20) || e.id);
                      return { over, off, lang: document.documentElement.lang, h1: document.getElementById('h1').innerText, add: document.getElementById('addLbl').innerText, sw: document.documentElement.scrollWidth, iw: innerWidth };
                    }""")
                    if R["over"]: F("label does not fit its button", f"{lang} {w}px card {i}: {R['over'][:3]}")
                    if R["off"]: F("control off screen in drawer", f"{lang} {w}px card {i}: {R['off'][:3]}")
                    if R["iw"] > w + 1 or R["sw"] > w + 1: F("page wider than screen", f"{lang} {w}px card {i}")
                    await pg.click("#nextQ"); await pg.wait_for_timeout(380)
                if lang != "en" and ("weeks lived" in R["h1"] or R["add"].strip() in ("Add your data", "Your data")): F("English left after switching language", f"{lang}: {R['h1'][:30]} / {R['add']}")
                for e in errs: F("JavaScript error", f"{lang} {w}: {e}")
                await ctx.close()
        # 2. slow phone dragging a slider
        count += 1
        ctx, pg, errs = await page(b, fails, "slow", throttle=6)
        await pg.goto(URL + "#b=1970-01-01&c=840"); await pg.wait_for_timeout(1500)
        await pg.click("#addBtn"); await pg.wait_for_timeout(600)
        await pg.click('#tierChips button[data-t="tMeasured"]'); await pg.wait_for_timeout(700)
        # time the page's own work per slider step (long tasks), not the browser's frame cadence
        dt = await pg.evaluate("""async()=>{const e=document.getElementById('q-fit');let worst=0;
          const po=new PerformanceObserver(l=>{for(const x of l.getEntries())worst=Math.max(worst,x.duration)});try{po.observe({type:'longtask',buffered:false})}catch(_){}
          for(let v=20;v<80;v+=3){e.value=v;e.dispatchEvent(new Event('input'));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));}
          await new Promise(r=>setTimeout(r,600));po.disconnect();return worst}""")
        if dt > 300: F("slider blocks a slow phone", f"longest task {dt:.0f} ms at 6x CPU throttle")
        await ctx.close()
        # 3. older browsers: missing APIs
        for name, init in [("no ResizeObserver", "delete window.ResizeObserver"), ("no <dialog>.showModal", "HTMLDialogElement.prototype.showModal=undefined"),
                           ("no Intl.DisplayNames", "delete Intl.DisplayNames"), ("no inert", "Object.defineProperty(HTMLElement.prototype,'inert',{set(){},get(){return false}})"),
                           ("localStorage throws", "Object.defineProperty(window,'localStorage',{get(){throw new Error('denied')}})")]:
            count += 1
            ctx, pg, errs = await page(b, fails, name, 1280, 800, init=init)
            await pg.goto(URL + "#b=1990-01-01"); await pg.wait_for_timeout(900)
            ok = await pg.evaluate("document.querySelector('#grid').height > 50")
            try: await pg.click("#howBtn", timeout=1500); await pg.wait_for_timeout(200)
            except Exception as e: errs.append("how click: " + str(e)[:60])
            vis = await pg.evaluate("(()=>{const d=document.getElementById('how');return d.open||getComputedStyle(d).display!=='none'})()")
            if not ok: F("page broken in older browser", name)
            if not vis: F("How this works does not open in older browser", name)
            for e in errs: F("JavaScript error in older browser", f"{name}: {e[:120]}")
            await ctx.close()
        # 4. tampered and garbage links
        for hsh in ['#me={"fit":1000,"par":-5,"smoke":"<img src=x onerror=alert(1)>","cond":"zzz"}', "#c=99999&s=Q&l=xx&b=2024-13-45",
                    "#me=%7B%7B%7B", "#b=0000-00-00", "#c=900&b=1990-01-01&me=" + "x" * 5000]:
            count += 1
            ctx, pg, errs = await page(b, fails, "hash", 1280, 800)
            dialogs = []; pg.on("dialog", lambda d: (dialogs.append(d.message), asyncio.ensure_future(d.dismiss())))
            await pg.goto(URL + hsh); await pg.wait_for_timeout(900)
            txt = await pg.evaluate("document.body.innerText")
            if dialogs: F("script injection through the link", hsh[:60])
            if any(x in txt for x in ("NaN", "undefined", "Infinity")): F("garbage link shows broken numbers", hsh[:60])
            if not await pg.evaluate("document.querySelector('#grid').height > 50"): F("garbage link breaks the page", hsh[:60])
            for e in errs: F("JavaScript error from a garbage link", f"{hsh[:40]}: {e[:100]}")
            await ctx.close()
        # 5. JavaScript off
        count += 1
        ctx, pg, errs = await page(b, fails, "nojs", 1280, 800, js=False)
        await pg.goto(URL); txt = await pg.evaluate("document.body.innerText") if False else await pg.inner_text("body")
        if "JavaScript" not in txt: F("blank page with JavaScript off")
        await ctx.close()
        await b.close()
    n = sum(len(v) for v in fails.values())
    print(f"== {label}: {count} simulations, {n} failures in {len(fails)} kinds")
    for k, v in sorted(fails.items(), key=lambda kv: -len(kv[1])): print(f"  [{len(v):3}] {k}\n        e.g. {v[0]}")
asyncio.run(main())
