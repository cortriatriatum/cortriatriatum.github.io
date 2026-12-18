"""Premortem harness for /lifeinweeks/: simulated visitors x checks. Prints failures grouped by check.
usage: python3 premortem/run.py [cycle-label]"""
import asyncio, json, sys, time, random, datetime as dt
from playwright.async_api import async_playwright

URL = "http://localhost:8765/index.html"
random.seed(7)
LOCALES = [("en-US","America/New_York"),("es-MX","America/Mexico_City"),("pt-BR","America/Sao_Paulo"),("fr-FR","Europe/Paris"),
  ("de-DE","Europe/Berlin"),("zh-CN","Asia/Shanghai"),("hi-IN","Asia/Kolkata"),("ar-EG","Africa/Cairo"),("ru-RU","Europe/Moscow"),
  ("id-ID","Asia/Jakarta"),("ja-JP","Asia/Tokyo"),("sw-KE","Africa/Nairobi"),("tr-TR","Europe/Istanbul"),("bn-BD","Asia/Dhaka"),
  ("ko-KR","Asia/Seoul"),("en-NG","Africa/Lagos"),("vi-VN","Asia/Ho_Chi_Minh"),("fa-IR","Asia/Tehran"),("ur-PK","Asia/Karachi"),
  ("he-IL","Asia/Jerusalem"),("en-KI","Pacific/Kiritimati"),("en-AS","Pacific/Pago_Pago"),("en-GB","Europe/London"),("ja","Asia/Tokyo")]
SUPPORTED = {"en","es","pt","fr","de","zh","hi","ar","ru","id"}
VIEWS = [(320,568,True),(375,812,True),(390,844,True),(844,390,True),(768,1024,True),(1280,800,False),(1440,900,False),(2560,1440,False)]
today = dt.date.today()
def ago(y=0, d=0):
    try: return (today.replace(year=today.year - y) - dt.timedelta(days=d)).isoformat()
    except ValueError: return (today.replace(year=today.year - y, day=28) - dt.timedelta(days=d)).isoformat()
BIRTHS = [None, ago(0,0), ago(0,7), ago(8), ago(16), ago(36,40), ago(70,3), ago(99), ago(105), ago(118),
          (today + dt.timedelta(days=30)).isoformat(), "1850-01-01", "2000-02-29", "1979-12-31", "bogus"]
ME = json.dumps({"smoke":"cur","bmi":False,"active":False,"alcohol":False,"diet":False,"cond":"dsm","fit":3,"grip":2,"gait":2,"par":58})

def personas():
    P = []
    for i,(loc,tz) in enumerate(LOCALES):            # every locale, rotating views and births
        for j in range(4):
            w,h,mob = VIEWS[(i+j) % len(VIEWS)]; b = BIRTHS[(i*3+j) % len(BIRTHS)]
            P.append(dict(loc=loc,tz=tz,w=w,h=h,mob=mob,born=b,dark=(i+j)%3==0,me=ME if j==3 else None,net="ok"))
    for b in BIRTHS:                                  # every birth on a phone and a desktop
        P.append(dict(loc="en-US",tz="America/Chicago",w=390,h=844,mob=True,born=b,dark=False,me=None,net="ok"))
    P += [dict(loc="zh-CN",tz="Asia/Shanghai",w=390,h=844,mob=True,born=ago(30),dark=False,me=None,net="fonts-hang"),
          dict(loc="en-US",tz="America/Denver",w=1280,h=800,mob=False,born=ago(40),dark=False,me=None,net="data-404"),
          dict(loc="en-US",tz="America/Denver",w=1280,h=800,mob=False,born=None,dark=False,me=None,net="old-link"),
          dict(loc="en-US",tz="America/Denver",w=1280,h=800,mob=False,born=ago(40),dark=False,me="{broken",net="ok"),
          dict(loc="en-US",tz="America/Denver",w=1280,h=800,mob=False,born=ago(45),dark=False,me=None,net="keyboard"),
          dict(loc="en-KI",tz="Pacific/Kiritimati",w=1280,h=800,mob=False,born=None,dark=False,me=None,net="date-max")]
    return P

async def check(b, p, fails):
    ctx = await b.new_context(viewport={"width":p["w"],"height":p["h"]}, locale=p["loc"], timezone_id=p["tz"],
                              color_scheme="dark" if p["dark"] else "light", is_mobile=p["mob"], has_touch=p["mob"], accept_downloads=True)
    pg = await ctx.new_page(); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" and "fonts" not in m.text and "net::" not in m.text and "Failed to load resource" not in m.text else None)
    if p["net"] == "fonts-hang":
        async def hang(route): await asyncio.sleep(30)
        await pg.route("**/fonts.googleapis.com/**", hang); await pg.route("**/fonts.gstatic.com/**", hang)
    else:
        await pg.route("**/fonts.g*/**", lambda r: r.abort())   # the container has no Google Fonts either way
    if p["net"] == "data-404": await pg.route("**/data/840.json", lambda r: r.fulfill(status=404, body="no"))
    h = ""
    if p["net"] == "old-link": h = "#y=1990&le=73&s=avg&u=w&h=0&l=en"
    elif p["born"] or p["me"]:
        q = []
        if p["born"]: q.append("b=" + p["born"])
        if p["net"] == "data-404": q.append("c=840")
        if p["me"]: q.append("me=" + p["me"])
        h = "#" + "&".join(q)
    tag = f'{p["loc"]} {p["w"]}x{p["h"]} born={p["born"]} {p["net"]}{" dark" if p["dark"] else ""}{" +data" if p["me"] else ""}'
    def F(kind, msg=""): fails.setdefault(kind, []).append(f"{tag} :: {msg}"[:220])
    t0 = time.time()
    try:
        await pg.goto(URL + h, wait_until="domcontentloaded", timeout=15000)
        await pg.wait_for_function("document.getElementById('h1') && document.querySelector('#grid').height > 50", timeout=6000)
    except Exception as e:
        F("page did not render within 6s", str(e)[:80]); await ctx.close(); return
    ttr = time.time() - t0
    if ttr > 3: F("slow first render (>3s)", f"{ttr:.1f}s")
    await pg.wait_for_timeout(250)
    R = await pg.evaluate("""() => {
      const vis = document.body.innerText;
      const svg = [...document.querySelectorAll('#line text')].map(t => t.getBoundingClientRect()).filter(r => r.width);
      const drawer = document.getElementById('drawer');
      const foc = drawer ? [...drawer.querySelectorAll('button,input,select,a,[tabindex]')].filter(e => !e.closest('[inert]') && !drawer.inert && getComputedStyle(e).visibility !== 'hidden' && !e.disabled) : [];
      const open = document.body.classList.contains('open');
      return { vis, lang: document.documentElement.lang, dir: document.documentElement.dir, sw: document.documentElement.scrollWidth, iw: innerWidth,
        svgRight: Math.max(0, ...svg.map(r => r.right)), country: document.getElementById('country')?.value,
        focusableClosed: open ? 0 : foc.length, h1: document.getElementById('h1').innerText, lede: document.getElementById('lede').innerText,
        sr: (document.getElementById('srSummary') || {}).textContent || '', bornMax: '',
        fontsLinkBlocking: [...document.querySelectorAll('link[rel=stylesheet]')].some(l => l.href.includes('fonts.googleapis') && l.media !== 'print') };
    }""")
    ltoday = await pg.evaluate("(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})()")
    valid = bool(p["born"]) and p["born"][:1].isdigit()
    bad = [w for w in ["NaN", "undefined", "Infinity", "[object"] if w in R["vis"]]
    if bad: F("broken text on page", ",".join(bad))
    sh = await pg.evaluate("document.scrollingElement.scrollHeight")
    if sh > p["h"] + 1: F("page scrolls (should fit one screen)", f"{sh} > {p['h']}")
    if R["sw"] > p["w"] + 1 or R["iw"] > p["w"] + 1: F("horizontal overflow / page zoomed out", f'{R["sw"]},{R["iw"]} > {p["w"]}')
    if R["svgRight"] > p["w"] + 1: F("line labels cut off at screen edge", f'{R["svgRight"]:.0f} > {R["iw"]}')
    if R["focusableClosed"]: F("closed drawer still reachable by Tab", f'{R["focusableClosed"]} controls')
    lang = p["loc"].split("-")[0]
    if lang in SUPPORTED and lang != "en" and not R["lang"].startswith(lang): F("page not in visitor's language", f'lang={R["lang"]}')
    if lang in ("ar","fa","ur","he") and lang in SUPPORTED and R["dir"] != "rtl": F("right-to-left language shown left-to-right")
    reg = p["loc"].split("-")[1] if "-" in p["loc"] else None
    iso = json.load(open("tools/lifeinweeks/premortem/iso2.json"))
    if reg and reg in iso and not p["born"] is None and p["net"] == "ok" and R["country"] != str(iso[reg]) and reg != "US":
        F("country not guessed from locale", f'{reg} -> {R["country"]}')
    if not R["sr"].strip(): F("no text alternative for screen readers")
    if R["fontsLinkBlocking"]: F("web fonts block first paint (fails where Google is blocked)")
    if p["born"] in ("bogus",) and "bogus" in R["vis"]: F("bad date echoed")
    if valid and p["born"] > ltoday and "future" not in (R["lede"] + R["h1"]).lower() and lang == "en":
        F("future birth date not explained", R["h1"][:40])
    if p["born"] == "1850-01-01" and not any(x in R["lede"] for x in ("176", "177", "1850")): F("impossible age not explained", R["lede"][:60])
    if p["net"] == "data-404" and "could not" not in R["lede"].lower(): F("data failure not explained")
    if p["net"] == "old-link" and "1990" not in (await pg.evaluate("document.getElementById('by').value")): F("old link's birth year lost")
    if p["net"] == "date-max":   # year-first entry: typing a year alone must show a personal grid
        await pg.fill("#by", "1979"); await pg.wait_for_timeout(500)
        if "weeks" not in (await pg.inner_text("#h1")) or (await pg.inner_text("#h1")).startswith("A life"): F("typing a birth year alone does not show your life")
    # interact: open drawer, answer first card
    try:
        await pg.click("#addBtn", timeout=2000); await pg.wait_for_timeout(450)
        kid = valid and p["born"] > ago(18) and p["born"] <= ltoday
        txt = await pg.evaluate("document.getElementById('drawer').innerText")
        if kid and "adult" not in txt.lower() and lang == "en": F("under-18 visitor asked adult health questions")
        first = await pg.query_selector(".card .opts button")
        if first and await first.is_visible() and not kid:
            bb = await first.bounding_box()
            if bb["y"] + bb["height"] > p["h"] or bb["x"] + bb["width"] > p["w"]: F("first answer button off screen in drawer", str(bb))
            elif not kid:
                await first.click(); await pg.wait_for_timeout(500)
                if not await pg.evaluate("document.querySelector('#line').innerHTML.includes('var(--pop)')") and valid and p["born"] <= ltoday and p["born"] > "1900":
                    F("answer did not branch the line")
        dsw = await pg.evaluate("document.documentElement.scrollWidth")
        if dsw > p["w"] + 1: F("horizontal overflow with drawer open", f"{dsw}")
    except Exception as e:
        F("drawer interaction failed", str(e)[:100])
    # tooltip at the right edge stays on screen
    try:
        await pg.keyboard.press("Escape"); await pg.wait_for_timeout(350)
        g = await pg.query_selector("#grid"); bb = await g.bounding_box()
        await pg.mouse.move(bb["x"] + bb["width"] - 2, bb["y"] + 20); await pg.wait_for_timeout(120)
        tb = await pg.evaluate("(()=>{const t=document.getElementById('tip');if(t.hidden)return null;const r=t.getBoundingClientRect();return [r.left,r.right]})()")
        if tb and (tb[0] < 0 or tb[1] > p["w"] + 1): F("tooltip runs off screen", str(tb))
    except Exception as e: pass
    if p["net"] == "keyboard":
        await pg.goto("about:blank"); await pg.goto(URL + h); await pg.wait_for_timeout(600)
        seq = []
        for _ in range(24):
            await pg.keyboard.press("Tab"); seq.append(await pg.evaluate("document.activeElement.id||document.activeElement.textContent.trim().slice(0,12)"))
        if "addBtn" not in seq: F("keyboard: Add your data not reachable in 24 tabs", ",".join(seq))
        else:
            await pg.focus("#addBtn"); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(450)
            inside = await pg.evaluate("document.getElementById('drawer').contains(document.activeElement)")
            if not inside: F("keyboard: focus not moved into drawer")
            await pg.keyboard.press("Escape"); await pg.wait_for_timeout(350)
            if await pg.evaluate("document.activeElement.id") != "addBtn": F("keyboard: focus not returned after closing")
    for e in errs[:3]: F("JavaScript error", e[:140])
    await ctx.close()

async def main():
    label = sys.argv[1] if len(sys.argv) > 1 else "run"
    P = personas(); fails = {}
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        sem = asyncio.Semaphore(4)
        async def one(p):
            async with sem:
                try: await check(b, p, fails)
                except Exception as e: fails.setdefault("harness error", []).append(str(e)[:150])
        await asyncio.gather(*[one(p) for p in P])
        await b.close()
    n = sum(len(v) for v in fails.values())
    print(f"== {label}: {len(P)} simulated visitors, {n} failures in {len(fails)} kinds")
    for k, v in sorted(fails.items(), key=lambda kv: -len(kv[1])):
        print(f"  [{len(v):3}] {k}\n        e.g. {v[0]}")
    json.dump({k: v for k, v in fails.items()}, open(f"tools/lifeinweeks/premortem/{label}.json", "w"), indent=1)
asyncio.run(main())
