/* Seasons and holidays, in Portland's calendar: the site themes itself. Sets data-season and data-holiday on <html>
   and puts a seasonal or holiday touch on the figure's beanie in every drawing (Ink.decor). Common and obscure days
   alike, and no religious holidays. How each date is found:
   - fixed dates and rules ("4th Thursday of November") are computed;
   - solstices and equinoxes come from Meeus's algorithm (Astronomical Algorithms, ch. 27), to about a minute;
   - Lunar New Year and Mid-Autumn come from tables checked against published calendars, through 2030.
     Extend TABLES when that runs out (tools/check_site.py warns a year ahead).
   Religious holidays are left out on purpose, so no reader feels singled out or left out. */
(function () {
  'use strict';
  var TZ = 'America/Los_Angeles';
  var TABLES = {
    lunarNewYear: { 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03' },
    midAutumn:    { 2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22', 2030: '09-12' }
  };
  var TABLE_END = 2030;

  /* ---------- dates as plain civil days ---------- */
  function key(y, m, d) { return y + '-' + (m < 10 ? '0' : '') + m + '-' + (d < 10 ? '0' : '') + d; }
  function civil(date, tz) {
    var o = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz || TZ, year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(date).forEach(function (p) { o[p.type] = p.value; });
    return { y: +o.year, m: +o.month, d: +o.day };
  }
  function utcNoon(y, m, d) { return new Date(Date.UTC(y, m - 1, d, 12)); }
  function addDays(c, n) { var t = utcNoon(c.y, c.m, c.d); t.setUTCDate(t.getUTCDate() + n); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  function dow(c) { return utcNoon(c.y, c.m, c.d).getUTCDay(); }
  function nthWeekday(y, m, wd, n) { /* n = 1..5, or -1 for last */
    if (n > 0) { var first = dow({ y: y, m: m, d: 1 }); return 1 + (wd - first + 7) % 7 + (n - 1) * 7; }
    var last = new Date(Date.UTC(y, m, 0)).getUTCDate(), ld = dow({ y: y, m: m, d: last }); return last - (ld - wd + 7) % 7;
  }

  /* ---------- solstices and equinoxes (Meeus ch. 27), as instants ---------- */
  var TERMS = [[485,324.96,1934.136],[203,337.23,32964.467],[199,342.08,20.186],[182,27.85,445267.112],[156,73.14,45036.886],[136,171.52,22518.443],
    [77,222.54,65928.934],[74,296.72,3034.906],[70,243.58,9037.513],[58,119.81,33718.147],[52,297.17,150.678],[50,21.02,2281.226],[45,247.54,29929.562],
    [44,325.15,31555.956],[29,60.93,4443.417],[18,155.12,67555.328],[17,288.79,4562.452],[16,198.04,62894.029],[14,199.76,31436.921],[12,95.39,14577.848],
    [12,287.11,31931.756],[12,320.81,34777.259],[9,227.73,1222.114],[8,15.45,16859.074]];
  function seasonInstant(y, which) { /* which: 0 March equinox, 1 June solstice, 2 September equinox, 3 December solstice */
    var Y = (y - 2000) / 1000, c = [[2451623.80984, 365242.37404, .05169, -.00411, -.00057], [2451716.56767, 365241.62603, .00325, .00888, -.00030],
      [2451810.21715, 365242.01767, -.11575, .00337, .00078], [2451900.05952, 365242.74049, -.06223, -.00823, .00032]][which];
    var J0 = c[0] + c[1] * Y + c[2] * Y * Y + c[3] * Y * Y * Y + c[4] * Y * Y * Y * Y, T = (J0 - 2451545) / 36525, rad = Math.PI / 180;
    var W = (35999.373 * T - 2.47) * rad, dl = 1 + .0334 * Math.cos(W) + .0007 * Math.cos(2 * W), S = 0;
    TERMS.forEach(function (t) { S += t[0] * Math.cos((t[1] + t[2] * T) * rad); });
    var JDE = J0 + .00001 * S / dl, dT = 69 / 86400;   /* TT to UT, about 69 s in this decade */
    return new Date((JDE - dT - 2440587.5) * 864e5);
  }

  /* ---------- the browser's own calendars ---------- */
  function fromTable(name, c, len) {
    for (var i = 0; i < (len || 1); i++) { var b = addDays(c, -i), v = TABLES[name][b.y]; if (v && v === key(b.y, b.m, b.d).slice(5)) return i; }
    return -1;
  }

  /* ---------- the holidays ----------
     kind: common or obscure. decor: the touch on the figure's beanie.
     Each "on(c)" gets a civil day {y, m, d} and returns false or { day: n } for multi-day holidays. */
  function fixed(m, d, len) { return function (c) { for (var i = 0; i < (len || 1); i++) { var b = addDays(c, -i); if (b.m === m && b.d === d) return { day: i }; } return false; }; }
  function rule(m, wd, n) { return function (c) { return c.m === m && c.d === nthWeekday(c.y, m, wd, n) && { day: 0 }; }; }
  function astro(which) { return function (c) { var t = civil(seasonInstant(c.y, which)); return t.m === c.m && t.d === c.d && { day: 0, at: seasonInstant(c.y, which) }; }; }
  function tab(name, len) { return function (c) { var i = fromTable(name, c, len); return i >= 0 && { day: i }; }; }

  var H = [
    { id: 'new-year', name: "New Year's Day", kind: 'common', on: fixed(1, 1), decor: 'party', line: 'A new year on the Gregorian calendar.' },
    { id: 'mlk', name: 'Martin Luther King Jr. Day', kind: 'common', on: rule(1, 1, 3), decor: 'star', line: 'Honoring Martin Luther King Jr., born January 15, 1929.' },
    { id: 'burns', name: 'Burns Night', kind: 'obscure', on: fixed(1, 25), decor: 'badge:♪', line: 'Robert Burns was born on January 25, 1759. Supper, poems, haggis.' },
    { id: 'lny', name: 'Lunar New Year', kind: 'common', on: tab('lunarNewYear'), decor: 'party', line: 'The first day of the year on the Chinese lunisolar calendar.' },
    { id: 'groundhog', name: 'Groundhog Day', kind: 'obscure', on: fixed(2, 2), decor: 'snow', line: 'A groundhog in Pennsylvania forecasts six more weeks of winter, or not.' },
    { id: 'women-science', name: 'International Day of Women and Girls in Science', kind: 'obscure', on: fixed(2, 11), decor: 'star', line: 'A UN day, every February 11.' },
    { id: 'darwin', name: 'Darwin Day', kind: 'obscure', on: fixed(2, 12), decor: 'leaf', line: 'Charles Darwin was born on February 12, 1809.' },
    { id: 'valentine', name: "Valentine's Day", kind: 'common', on: fixed(2, 14), decor: 'heart', line: 'For the people you love.' },
    { id: 'presidents', name: "Presidents' Day", kind: 'common', on: rule(2, 1, 3), decor: 'star', line: 'Washington was born on February 22, 1732.' },
    { id: 'leap', name: 'Leap Day', kind: 'obscure', on: fixed(2, 29), decor: 'party', line: 'An extra day that keeps the calendar in step with the seasons.' },
    { id: 'pi', name: 'Pi Day', kind: 'obscure', on: fixed(3, 14), decor: 'badge:π', line: '3.14. Also Albert Einstein\u2019s birthday (1879).' },
    { id: 'patrick', name: "St. Patrick's Day", kind: 'common', on: fixed(3, 17), decor: 'shamrock', line: 'The feast day of Ireland\u2019s patron saint.' },
    { id: 'march-equinox', name: 'Spring equinox', kind: 'common', on: astro(0), decor: 'flower', line: 'Day and night are close to equal everywhere on Earth.' },
    { id: 'nowruz', name: 'Nowruz', kind: 'common', on: astro(0), decor: 'flower', line: 'The Persian New Year begins with spring.' },
    { id: 'doctors', name: "National Doctors' Day", kind: 'obscure', on: fixed(3, 30), decor: 'badge:+', line: 'On March 30, 1842, Crawford Long first used ether as an anesthetic in surgery.' },
    { id: 'earth', name: 'Earth Day', kind: 'common', on: fixed(4, 22), decor: 'leaf', line: 'First held on April 22, 1970.' },
    { id: 'book', name: 'World Book Day', kind: 'obscure', on: fixed(4, 23), decor: 'badge:¶', line: 'UNESCO\u2019s day for books and reading.' },
    { id: 'dna', name: 'DNA Day', kind: 'obscure', on: fixed(4, 25), decor: 'badge:DNA', line: 'The double-helix papers were published on April 25, 1953.' },
    { id: 'hand-hygiene', name: 'World Hand Hygiene Day', kind: 'obscure', on: fixed(5, 5), decor: 'badge:+', line: 'The WHO\u2019s yearly day for clean hands in health care.' },
    { id: 'mother', name: "Mother's Day", kind: 'common', on: rule(5, 0, 2), decor: 'flower', line: 'Second Sunday in May, in the US.' },
    { id: 'nurses', name: 'International Nurses Day', kind: 'obscure', on: fixed(5, 12), decor: 'badge:+', line: 'Florence Nightingale was born on May 12, 1820.' },
    { id: 'towel', name: 'Towel Day', kind: 'obscure', on: fixed(5, 25), decor: 'badge:42', line: 'For Douglas Adams. Know where your towel is.' },
    { id: 'memorial', name: 'Memorial Day', kind: 'common', on: rule(5, 1, -1), decor: 'star', line: 'Remembering those who died in US military service.' },
    { id: 'bloomsday', name: 'Bloomsday', kind: 'obscure', on: fixed(6, 16), decor: 'badge:yes', line: 'Joyce\u2019s Ulysses takes place on June 16, 1904.' },
    { id: 'father', name: "Father's Day", kind: 'common', on: rule(6, 0, 3), decor: 'star', line: 'Third Sunday in June, in the US.' },
    { id: 'juneteenth', name: 'Juneteenth', kind: 'common', on: fixed(6, 19), decor: 'star', line: 'On June 19, 1865, freedom was announced to enslaved people in Galveston, Texas.' },
    { id: 'june-solstice', name: 'Summer solstice', kind: 'common', on: astro(1), decor: 'sun', line: 'The longest day of the year in Portland.' },
    { id: 'tau', name: 'Tau Day', kind: 'obscure', on: fixed(6, 28), decor: 'badge:τ', line: '6.28: twice pi, for people who think in whole circles.' },
    { id: 'july4', name: 'Independence Day', kind: 'common', on: fixed(7, 4), decor: 'party', line: 'The Declaration of Independence, 1776.' },
    { id: 'pi-approx', name: 'Pi Approximation Day', kind: 'obscure', on: fixed(7, 22), decor: 'badge:π', line: '22/7, close enough.' },
    { id: 'labor', name: 'Labor Day', kind: 'common', on: rule(9, 1, 1), decor: 'star', line: 'First Monday in September, in the US.' },
    { id: 'pirate', name: 'Talk Like a Pirate Day', kind: 'obscure', on: fixed(9, 19), decor: 'patch', line: 'Arr.' },
    { id: 'sept-equinox', name: 'Autumn equinox', kind: 'common', on: astro(2), decor: 'leaf', line: 'Day and night are close to equal again.' },
    { id: 'mid-autumn', name: 'Mid-Autumn Festival', kind: 'common', on: tab('midAutumn'), decor: 'moon', line: 'The full moon of the eighth lunar month. Mooncakes.' },
    { id: 'heart', name: 'World Heart Day', kind: 'obscure', on: fixed(9, 29), decor: 'heart', line: 'The World Heart Federation\u2019s day, every September 29.' },
    { id: 'ada', name: 'Ada Lovelace Day', kind: 'obscure', on: rule(10, 2, 2), decor: 'badge:01', line: 'Second Tuesday of October, for women in science, technology, engineering and math.' },
    { id: 'thrombosis', name: 'World Thrombosis Day', kind: 'obscure', on: fixed(10, 13), decor: 'heart', line: 'On Rudolf Virchow\u2019s birthday (1821). Blood clots are this lab\u2019s business.' },
    { id: 'anaesthesia', name: 'World Anaesthesia Day', kind: 'obscure', on: fixed(10, 16), decor: 'badge:z', line: 'Ether was first demonstrated in public in Boston on October 16, 1846.' },
    { id: 'mole', name: 'Mole Day', kind: 'obscure', on: fixed(10, 23), decor: 'badge:mol', line: 'From 6:02 a.m. to 6:02 p.m., for 6.02 \u00d7 10\u00b2\u00b3.' },
    { id: 'halloween', name: 'Halloween', kind: 'common', on: fixed(10, 31), decor: 'leaf', line: 'Doodle, a black cat, has been waiting all year.' },
    { id: 'radiography', name: 'World Radiography Day', kind: 'obscure', on: fixed(11, 8), decor: 'badge:X', line: 'Wilhelm R\u00f6ntgen discovered X-rays on November 8, 1895.' },
    { id: 'veterans', name: 'Veterans Day', kind: 'common', on: fixed(11, 11), decor: 'star', line: 'The armistice that ended World War I took effect on November 11, 1918.' },
    { id: 'thanksgiving', name: 'Thanksgiving', kind: 'common', on: rule(11, 4, 4), decor: 'leaf', line: 'Fourth Thursday of November.' },
    { id: 'nobel', name: 'Nobel Prize Day', kind: 'obscure', on: fixed(12, 10), decor: 'medal', line: 'The prizes are presented on the anniversary of Alfred Nobel\u2019s death.' },
    { id: 'dec-solstice', name: 'Winter solstice', kind: 'common', on: astro(3), decor: 'snow', line: 'The longest night of the year in Portland. From tomorrow, the days get longer.' },
    { id: 'festivus', name: 'Festivus', kind: 'obscure', on: fixed(12, 23), decor: 'party', line: 'An unadorned aluminum pole, and the airing of grievances.' },
    { id: 'boxing', name: 'Boxing Day', kind: 'obscure', on: fixed(12, 26), decor: 'snow', line: 'The day after Christmas, in Britain and the Commonwealth.' },
    { id: 'kwanzaa', name: 'Kwanzaa', kind: 'common', on: fixed(12, 26, 7), decor: 'star', line: 'Seven days, seven principles; one more candle each night.' },
    { id: 'nye', name: "New Year's Eve", kind: 'common', on: fixed(12, 31), decor: 'party', line: 'Hogmanay in Scotland.' },
    { id: 'friday13', name: 'Friday the 13th', kind: 'obscure', on: function (c) { return c.d === 13 && dow(c) === 5 && { day: 0 }; }, decor: 'badge:13', line: 'Doodle, a black cat, considers it a lucky day.' }
  ];

  function seasonOf(c) { return ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][c.m - 1]; }
  function on(c) { var out = []; H.forEach(function (h) { var r = h.on(c); if (r) out.push({ h: h, r: r, c: c }); }); return out; }
  function upcoming(c, n, max) { var out = []; for (var i = 1; i <= (max || 120) && out.length < n; i++) { var d = addDays(c, i); on(d).forEach(function (x) { if (x.r.day === 0 && out.length < n) { x.inDays = i; out.push(x); } }); } return out; }

  var API = { TZ: TZ, H: H, TABLES: TABLES, TABLE_END: TABLE_END, civil: civil, addDays: addDays, seasonOf: seasonOf, on: on, upcoming: upcoming,
    seasonInstant: seasonInstant, nthWeekday: nthWeekday, today: function () { return civil(new Date()); } };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  window.InkSeason = API;

  /* =================== the theme: nothing to read, the site just changes ===================
     data-season on <html> sets a faint seasonal page tint (ink.css, light theme only). On a holiday, data-holiday is set
     and every drawing of the figure on every page wears that day's touch on his beanie; on other days, the season's. */
  var root = document.documentElement, today = API.today(), now = on(today), season = seasonOf(today);
  /* The day's main holiday: a common one before an obscure one, and one that starts today before one already under way. */
  var main = now.slice().sort(function (a, b) { return (a.h.kind !== 'common') - (b.h.kind !== 'common') || (a.r.day || 0) - (b.r.day || 0); })[0] || null;
  root.setAttribute('data-season', season);
  if (main) root.setAttribute('data-holiday', main.h.id);
  var DECOR_BY_SEASON = { winter: 'snow', spring: 'flower', summer: 'sun', autumn: 'leaf' };
  var decorKind = (main && main.h.decor) || DECOR_BY_SEASON[season];

  function start() {
    var I = window.Ink; if (!I || !I.FIG || I.plain()) return;
    var S = I.S, O = I.O, Ln = I.Ln, WASH = I.WASH, COL = I.COL;
    function fillPath(p, col) { var C = I.ctx; C.save(); C.fillStyle = col; C.beginPath(); p.forEach(function (q, i) { i ? C.lineTo(q[0], q[1]) : C.moveTo(q[0], q[1]); }); C.fill(); C.restore(); }
    function star(x, y, r, fill) { var p = []; for (var i = 0; i <= 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } if (fill) fillPath(p, fill); S(p, 1.2); }
    function heart(x, y, r, fill) { var p = []; for (var i = 0; i <= 24; i++) { var t = i / 24 * 6.283; p.push([x + r * .06 * 16 * Math.pow(Math.sin(t), 3), y - r * .06 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]); } if (fill) fillPath(p, fill); S(p, 1.2); }
    function flake(x, y, r) { for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; Ln(x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r, 1.1); } }
    function leafShape(x, y, s, rot, col) { var C = I.ctx; C.save(); C.translate(x, y); C.rotate(rot || 0); WASH(0, 0, 9 * s, 5 * s, col, .55, 7);
      S([[-10 * s, 0], [-3 * s, -6 * s], [8 * s, -3 * s], [11 * s, 0], [8 * s, 3 * s], [-3 * s, 6 * s], [-10 * s, 0]], 1.2); C.restore(); }
    function flowerShape(x, y, s, col) { for (var i = 0; i < 5; i++) { var a = i * 1.2566; O(x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 3.6 * s, 1, col); } O(x, y, 2.6 * s, 1, COL.sun); }
    /* The touch on the figure's beanie. Head centre (hx, hy); the beanie's top is near hy - 20; fc is the way he faces. */
    var D = {
      party: function (hx, hy, fc) { var b = [hx - 2 * fc, hy - 21], p = [[b[0] - 7, b[1]], [b[0] + 2 * fc, b[1] - 20], [b[0] + 7, b[1]]]; fillPath(p, COL.sun); S(p, 1.4); O(b[0] + 2 * fc, b[1] - 21, 2.4, 1, COL.pop); },
      snow: function (hx, hy, fc) { flake(hx + 7 * fc, hy - 11, 3.2); },
      flower: function (hx, hy, fc) { flowerShape(hx + 9 * fc, hy - 10, .55, COL.rose); },
      leaf: function (hx, hy, fc) { leafShape(hx + 9 * fc, hy - 11, .45, -.5 * fc, COL.pop); },
      sun: function (hx, hy) { S([[hx - 20, hy - 6], [hx + 22, hy - 6]], 2.4); },
      heart: function (hx, hy, fc) { heart(hx + 8 * fc, hy - 11, 5, COL.rose); },
      star: function (hx, hy, fc) { star(hx + 8 * fc, hy - 11, 4.5, COL.sun); },
      shamrock: function (hx, hy, fc) { for (var i = 0; i < 3; i++) { var a = -Math.PI / 2 + i * 2.094; heart(hx + 8 * fc + Math.cos(a) * 3, hy - 11 + Math.sin(a) * 3, 3, COL.leaf); } },
      medal: function (hx, hy, fc) { var x = hx + 8 * fc, y = hy - 10; Ln(x - 2, y - 6, x, y - 1, 1); Ln(x + 2, y - 6, x, y - 1, 1); O(x, y + 2, 3.4, 1, COL.sun); },
      moon: function (hx, hy, fc) { O(hx + 8 * fc, hy - 12, 4.2, 1.1, COL.sun); },
      /* a little pin on the beanie with a glyph on it: pi on Pi Day, 42 on Towel Day */
      badge: function (hx, hy, fc, txt) { var C = I.ctx, x = hx + 9 * fc, y = hy - 12; C.save(); C.font = '700 7px "JetBrains Mono",monospace'; var w = Math.max(9, C.measureText(txt).width + 5);
        C.fillStyle = COL.paper; C.beginPath(); if (C.roundRect) C.roundRect(x - w / 2, y - 5, w, 10, 5); else C.rect(x - w / 2, y - 5, w, 10); C.fill(); C.lineWidth = 1; C.strokeStyle = COL.ink; C.stroke();
        C.fillStyle = COL.ink; C.textAlign = 'center'; C.textBaseline = 'middle'; C.fillText(txt, x, y + .5); C.restore(); },
      patch: function (hx, hy, fc) { O(hx + fc * 2 + 5, hy + 3, 4.2, 1.2, COL.ink); Ln(hx - 15, hy - 6, hx + 16, hy - 2, 1.2); }
    };
    var parts = String(decorKind).split(':'), fn = D[parts[0]], arg = parts.slice(1).join(':');
    if (fn) I.decor(function (hx, hy, fc) { fn(hx, hy, fc, arg); });
  }
  /* season.js loads before the page's ink.js. Chrome has a global of its own named Ink, so wait for ours. */
  var started = false; function go() { if (started || !(window.Ink && window.Ink.FIG)) return; started = true; start(); }
  go(); document.addEventListener('DOMContentLoaded', go); addEventListener('load', go);
})();
