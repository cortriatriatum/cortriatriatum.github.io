"""Every number the page states twice must agree, in every theme and language that changes wording."""
import asyncio, re
from playwright.async_api import async_playwright
U = "http://localhost:8765/index.html"
def num(s): 
    m = re.findall(r"\d[\d,]*", s); return [int(x.replace(",", "")) for x in m]
async def main():
    fails = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for born in ["1960-06-01", "1988-03-20", "2001-12-31", "1940-02-29"]:
            for dark in (False, True):
                pg = await b.new_page(viewport={"width": 1288, "height": 726}, color_scheme="dark" if dark else "light")
                await pg.route("**/fonts.g*/**", lambda r: r.abort())
                await pg.goto(f"{U}#b={born}&c=840"); await pg.wait_for_timeout(1300)
                d = await pg.evaluate("""()=>({h1:h1.innerText, lede:lede.innerText, up:uUp.innerText, down:uDown.innerText, mem:mgrid.innerText, legend:document.querySelector('.legend').innerText, pct:pct.innerText})""")
                tag = f"{born} {'dark' if dark else 'light'}"
                h1w = num(d["h1"])[0]
                upw = int(re.search(r"([\d,]+) weeks", d["up"]).group(1).replace(",", ""))
                updays = int(re.search(r"([\d,]+) days", d["up"]).group(1).replace(",", ""))
                weekN = int(re.search(r"week ([\d,]+) of", d["mem"]).group(1).replace(",", ""))
                sunr = int(re.search(r"([\d,]+)\s*sunrises", d["mem"]).group(1).replace(",", ""))
                ledew = int(re.search(r"about ([\d,]+) more weeks", d["lede"]).group(1).replace(",", ""))
                downw = int(re.search(r"([\d,]+) weeks", d["down"]).group(1).replace(",", "")) if "weeks" in d["down"] else None
                ledeage = int(re.search(r"riding at (\d+)", d["lede"]).group(1))
                pctage = int(re.search(r"to age (\d+)", d["pct"]).group(1))
                if h1w != upw: fails.append(f"{tag}: headline {h1w} weeks vs clock {upw}")
                if weekN != h1w + 1: fails.append(f"{tag}: 'week {weekN} of your life' vs {h1w} lived")
                if sunr != updays: fails.append(f"{tag}: {sunr} sunrises vs {updays} days")
                if downw is not None and ledew != downw: fails.append(f"{tag}: summary {ledew} more weeks vs countdown {downw}")
                if ledeage != pctage: fails.append(f"{tag}: summary age {ledeage} vs percent target {pctage}")
                if "darker" in d["legend"] or "lighter" in d["legend"]: fails.append(f"{tag}: legend names a shade that depends on the theme")
                await pg.close()
        pg = await b.new_page(viewport={"width": 1288, "height": 726}); await pg.route("**/fonts.g*/**", lambda r: r.abort())
        await pg.goto(U + "#c=840"); await pg.wait_for_timeout(1200)
        lede = await pg.inner_text("#lede"); note = await pg.inner_text("#mnote"); mem = await pg.inner_text("#mgrid")
        if not re.search(r"about [\d,]+ weeks", lede): fails.append("newborn summary has no unit: " + lede[:90])
        if "in United States" in lede: fails.append("missing 'the': " + lede[:60])
        if "heart" in note and "heart" not in mem: fails.append("note explains numbers that are not shown")
        await b.close()
    print("consistency failures:", fails or "none")
asyncio.run(main())
