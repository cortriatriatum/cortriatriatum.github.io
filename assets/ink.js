/* Ink: the hand-drawn line engine shared by the home page, /ride/ and /room/.
   Every line is drawn live with a slight wobble that redraws 8 times a second ("line boil"), like
   hand-drawn animation. Colors come from the page's CSS tokens, so both themes work.
   The character (FIG) has a big head and eyes for appeal, eyes that follow a look target, squash and
   stretch, and a scarf that follows through. Other people (f.hair: 'bun', 'cap', 'curly', 'long') get their own hair
   and dot eyes; f.back draws the back of a head; f.clap claps; f.phone holds a phone; f.togo makes the mug a to-go cup.
   f.outfit dresses anyone: 'rick' (fleece, denim, clogs), 'labcoat' (a white coat), 'suit' (dark navy wool), 'cardigan',
   'friend' (purple hoodie, scarf, denim, wool socks, sandals), 'nurse' (the same hoodie and scarf over scrubs, with a
   badge). f.hair 'friend' is long, side-swept hair with a narrower face and lashes. CAT draws Doodle, a black American
   Shorthair, and BANANA his catnip banana; catAt(plan) walks him round a scene on a loop. Ink.weather() fetches Portland's current weather once per
   15 minutes (Open-Meteo, no key) and caches it. Nothing here runs in Plain mode or draws motion when the
   visitor asks for reduced motion. */
(function(){
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var COL = {};
  function readColors(){
    var cs = getComputedStyle(root);
    ['paper','ink','soft','rule','tint','sky','sun','rose','leaf','pop','night'].forEach(function(k){ COL[k] = cs.getPropertyValue('--' + k).trim(); });
  }
  readColors();
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors); } catch (e) {}
  new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  var DECOR = null;   // set by assets/season.js: draws a seasonal or holiday touch on the main figure
  var C = null, boil = 0, seedN = 0, T = 2, LW = 1;   // LW: line-weight factor, so a figure drawn scaled up keeps the scene's pen
  function rnd(n){ var x = Math.sin(n * 12.9898 + boil * 78.233) * 43758.5453; return x - Math.floor(x); }
  function J(){ return (rnd(++seedN) - .5) * 2; }
  function S(pts, w, a, col){
    if (pts.length < 2) return;
    C.globalAlpha = a == null ? 1 : a; C.lineWidth = (w || 2.2) * LW; C.strokeStyle = col || COL.ink; C.beginPath();
    for (var i = 0; i < pts.length - 1; i++){
      var x1 = pts[i][0], y1 = pts[i][1], x2 = pts[i+1][0], y2 = pts[i+1][1];
      var n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 14));
      for (var k = (i ? 1 : 0); k <= n; k++){
        var t = k / n, m = (k && k < n) ? 1 : .5;
        var x = x1 + (x2 - x1) * t + J() * m, y = y1 + (y2 - y1) * t + J() * m;
        if (i === 0 && k === 0) C.moveTo(x, y); else C.lineTo(x, y);
      }
    }
    C.stroke(); C.globalAlpha = 1;
  }
  function Ln(x1, y1, x2, y2, w, a, col){ S([[x1, y1], [x2, y2]], w, a, col); }
  function O(cx, cy, r, w, fill, a){
    var n = Math.max(10, Math.round(r * 1.1)), a0 = rnd(++seedN) * 6.28, p = [];
    for (var i = 0; i <= n + 1; i++){ var an = a0 + i / n * 6.42, rr = r + J() * .35; p.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]); }
    if (fill){ C.fillStyle = fill; C.beginPath(); C.arc(cx, cy, r, 0, 6.283); C.fill(); }
    S(p, w || 2, a);
  }
  function R(x, y, w, h, lw, fill){ if (fill){ C.fillStyle = fill; C.fillRect(x, y, w, h); } S([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y - 1]], lw || 2); }
  function H(x, y, w, h, gap, a){ C.save(); C.beginPath(); C.rect(x, y, w, h); C.clip(); for (var i = -h; i < w; i += gap || 9) Ln(x + i, y + h, x + i + h, y, 1, a == null ? .5 : a); C.restore(); }
  function TX(s, x, y, sz, al, font){ C.fillStyle = COL.ink; C.font = (sz || 22) + 'px ' + (font || '"Patrick Hand","Comic Sans MS",cursive'); C.textAlign = al || 'center'; C.fillText(s, x, y); }
  /* loose watercolor: three translucent, irregular blobs */
  function WASH(x, y, rx, ry, col, a, seed){
    if (!col) return; C.save(); C.fillStyle = col;
    for (var l = 0; l < 3; l++){
      C.globalAlpha = (a || .28) * (l ? .55 : 1); C.beginPath();
      for (var i = 0; i <= 14; i++){
        var an = i / 14 * 6.283, wob = 1 + .13 * Math.sin(an * 3 + seed + l * 1.7) + .07 * Math.sin(an * 5 + seed * 2.3);
        var px = x + Math.cos(an) * rx * wob * (1 - l * .08), py = y + Math.sin(an) * ry * wob * (1 - l * .08);
        if (i) C.lineTo(px, py); else C.moveTo(px, py);
      }
      C.closePath(); C.fill();
    }
    C.restore();
  }
  function ease(t){ return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function cl(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t){ return a + (b - a) * t; }
  function back(t){ var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }

  /* ---------- the character ---------- */
  /* ---------- clothes, drawn into the figure so they move with it ---------- */
  var OUTFIT = {
    rick:  { legs: '#4b6f9e', top: '#3f7f6e', pocket: '#d98a3a', feet: 'clogs' },
    friend: { legs: '#4b6f9e', top: '#7d4fb5', hood: true, scarf: '#d9822b', feet: 'sandals' },
    nurse: { legs: '#6f9fc9', top: '#7d4fb5', hood: true, scarf: '#d9822b', feet: 'shoes', badge: true },
    labcoat: { legs: '#3a4150', coat: true, feet: 'shoes' },
    suit: { legs: '#1d2840', legsA: .85, top: '#1d2840', topA: .88, lapels: true, wool: true, feet: 'shoes', shoe: '#2a2018' },   /* dark navy wool */
    cardigan: { legs: '#4b6f9e', top: '#c9a77c', buttons: true, feet: 'clogs' }
  };
  var SOCKS = ['#d9534f', '#e8b33c', '#5aa469', '#5b8dd9'];
  function garment(o, hx, hy, nx, ny, fc){
    var w = o.hood ? 12 : 11;
    if (o.coat){   /* a white coat: shoulders to mid-thigh, open down the front, lapels, a pen in the pocket */
      var cb = hy + 22, pts = [[nx - 10, ny + 2], [nx + 10, ny + 2], [hx + 14, cb], [hx - 14, cb]];
      C.fillStyle = COL.paper; C.beginPath(); C.moveTo(pts[0][0], pts[0][1]); pts.forEach(function(q){ C.lineTo(q[0], q[1]); }); C.closePath(); C.fill();
      S(pts.concat([pts[0]]), 1.6); Ln(nx + 2 * fc, ny + 8, hx + 2 * fc, cb, 1.1, .8);
      S([[nx - 6, ny + 2], [nx + 2 * fc, ny + 12], [nx + 6, ny + 2]], 1.3); R(nx - (fc > 0 ? 9 : 0), ny + 13, 8, 7, 1, null); Ln(nx - (fc > 0 ? 6 : -3), ny + 10, nx - (fc > 0 ? 6 : -3), ny + 15, 1.4, 1, '#3b6bb5');
      return; }
    if (o.hood){ C.save(); C.globalAlpha = .55; C.fillStyle = o.top; C.beginPath(); C.ellipse(nx - 10 * fc, ny - 9, 6, 9, 0, 0, 6.3); C.fill(); C.restore(); S([[nx - 3 * fc, ny + 1], [nx - 12 * fc, ny - 5], [nx - 11 * fc, ny - 16]], 1.8); }
    C.save(); C.globalAlpha = o.topA || .55; C.fillStyle = o.top; C.beginPath(); C.moveTo(hx - w, hy + 3); C.lineTo(hx + w, hy + 3); C.lineTo(nx + w * .85, ny + 3); C.lineTo(nx - w * .85, ny + 3); C.closePath(); C.fill(); C.restore();
    S([[hx - w, hy + 3], [nx - w * .85, ny + 3], [nx + w * .85, ny + 3], [hx + w, hy + 3]], 1.2, .7);
    if (o.hood){ S([[hx - 7, hy - 1], [hx - 5, hy - 9], [hx + 5, hy - 9], [hx + 7, hy - 1]], 1.1, .7); Ln(nx + 2 * fc, ny + 4, nx + 2 * fc, ny + 13, 1, .8); Ln(nx + 5 * fc, ny + 4, nx + 5 * fc, ny + 12, 1, .8); }
    if (o.pocket){ R(nx + (fc > 0 ? 2 : -9), ny + 8, 7, 6, 1, o.pocket); S([[nx - 5, ny + 2], [nx, ny + 7], [nx + 5, ny + 2]], 1.4); }
    if (o.wool){ for (var wl = 0; wl < 7; wl++){ var wy0 = ny + 6 + wl * ((hy - ny) / 7); Ln(nx - 7 + (wl % 3) * 5, wy0, nx - 5 + (wl % 3) * 5, wy0 + 1.5, .6, .35, COL.paper); } }
    if (o.lapels){ S([[nx - 5, ny + 2], [nx + 1 * fc, ny + 14], [nx + 5, ny + 2]], 1.3); C.fillStyle = COL.paper; C.beginPath(); C.moveTo(nx - 3, ny + 3); C.lineTo(nx + fc, ny + 11); C.lineTo(nx + 3, ny + 3); C.fill(); }
    if (o.buttons){ Ln(nx + 2 * fc, ny + 4, hx + 2 * fc, hy + 2, 1, .7); for (var bt = 0; bt < 3; bt++) O(nx + 4 * fc, ny + 8 + bt * 6, .9, .8, COL.ink); }
    if (o.badge){ Ln(nx - 3, ny + 3, nx + 4 * fc, ny + 14, .8, .7); R(nx + 4 * fc - 3, ny + 14, 6, 8, 1, COL.paper); }
  }
  function shoes(o, fx, fy, fc, i){
    if (o.feet === 'clogs'){ var c0 = Math.min(fx - 4 * fc, fx + 10 * fc); R(c0, fy - 6, 14, 8, 1.6, '#7a4b2e'); Ln(c0 - .5, fy + 2.5, c0 + 14.5, fy + 2.5, 2.6); }
    else if (o.feet === 'sandals'){ Ln(fx - 2.5, fy - 9, fx + 2.5, fy - 9, 3.2, .9, SOCKS[i * 2]); Ln(fx - 2.5, fy - 5.5, fx + 2.5, fy - 5.5, 3.2, .9, SOCKS[i * 2 + 1]);
      Ln(fx - 3 * fc, fy + 1.8, fx + 9 * fc, fy + 1.8, 2.6); Ln(fx + 2 * fc, fy - 2.5, fx + 3 * fc, fy + 1.5, 2.4, 1, '#8a6a4a'); Ln(fx + 6 * fc, fy - 1.5, fx + 7 * fc, fy + 1.5, 2.4, 1, '#8a6a4a'); }
    else if (o.feet === 'shoes'){ var s0 = Math.min(fx - 3 * fc, fx + 9 * fc); R(s0, fy - 4, 12, 6, 1.4, o.shoe || COL.paper); }
  }

  /* ---------- Doodle: a black American Shorthair, sleek as a panther, with gold eyes ----------
     c: { x, y (the floor or the shelf he is on), face, s (scale: the scene's figure zoom), pose: 'sit' | 'loaf' | 'walk', ph, seed } */
  var CATC = '#141414', CATEYE = '#a9d63c';
  /* his toy: a plush banana stuffed with catnip, with a stitched seam and brown tips */
  function BANANA(x, y, s, rot){
    C.save(); C.translate(x, y); C.rotate(rot || 0); C.scale(s || 1, s || 1); var lw0 = LW; LW = LW / (s || 1);
    var top = [], bot = [], i, a; for (i = 0; i <= 10; i++){ a = Math.PI * (1.15 + i / 10 * .7); top.push([Math.cos(a) * 12, Math.sin(a) * 7 + 6]); bot.push([Math.cos(a) * 11, Math.sin(a) * 4 + 7]); }
    var pts = top.concat(bot.reverse()); C.fillStyle = '#f2d64b'; C.beginPath(); C.moveTo(pts[0][0], pts[0][1]); pts.forEach(function(q){ C.lineTo(q[0], q[1]); }); C.closePath(); C.fill();
    S(pts.concat([pts[0]]), 1.2); O(top[0][0], top[0][1], 1.4, .8, '#6b4a2a'); O(top[10][0], top[10][1], 1.4, .8, '#6b4a2a');
    for (i = 2; i < 9; i += 2) Ln(top[i][0] * .95, top[i][1] + 2, top[i + 1][0] * .95, top[i + 1][1] + 2, .7, .6);
    LW = lw0; C.restore();
  }
  /* where he is in a scene's loop: plan is a list of [x, pose, seconds, face]; between stops he walks */
  function catAt(plan, speed, seed){
    var v = speed || 60, legs = [], tot = 0, i;
    for (i = 0; i < plan.length; i++){ var nx = plan[(i + 1) % plan.length]; legs.push([tot, plan[i][2]]); tot += plan[i][2]; legs.push([tot, Math.abs(nx[0] - plan[i][0]) / v]); tot += Math.abs(nx[0] - plan[i][0]) / v; }
    var t = ((T + (seed || 0) * 7.3) % tot + tot) % tot;
    for (i = 0; i < plan.length; i++){ var st = plan[i], nx2 = plan[(i + 1) % plan.length], d0 = legs[i * 2], d1 = legs[i * 2 + 1];
      if (t < d0[0] + d0[1]) return { x: st[0], pose: st[1], face: st[3] || 1, at: i, t: t - d0[0] };
      if (t < d1[0] + d1[1]){ var k = (t - d1[0]) / (d1[1] || 1); return { x: st[0] + (nx2[0] - st[0]) * k, pose: 'walk', face: nx2[0] >= st[0] ? 1 : -1, ph: t * 9, to: (i + 1) % plan.length }; } }
    return { x: plan[0][0], pose: plan[0][1], face: 1 };
  }
  function CAT(c){
    var fc = c.face || 1, k = c.s || 1, pose = c.pose || 'sit', still = reduce.matches, sd = c.seed || 0;
    var sw = still ? 0 : Math.sin(T * 1.7 + sd), blink = !still && ((T + sd) % 5.3) < .15;
    C.save(); C.translate(c.x, c.y); C.scale(fc * k, k); var lw0 = LW; LW = LW / k;
    function fillPath(pts){ C.fillStyle = CATC; C.beginPath(); C.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) C.lineTo(pts[i][0], pts[i][1]); C.closePath(); C.fill(); S(pts.concat([pts[0]]), 1.4); }
    function ell(cx, cy, rx, ry){ var p = []; for (var i = 0; i < 18; i++){ var a = i / 18 * 6.283; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } fillPath(p); }
    function tail(pts){ S(pts, 5.6, 1, COL.ink); S(pts, 3.2, 1, CATC); }
    function head(hx, hy){
      fillPath([[hx - 5, hy - 3], [hx - 4, hy - 10], [hx - .5, hy - 5]]); fillPath([[hx + 1, hy - 5.5], [hx + 4, hy - 10.5], [hx + 6, hy - 2.5]]);
      ell(hx, hy, 6.6, 5.8); fillPath([[hx + 4, hy - 1], [hx + 9, hy + 1.5], [hx + 4.5, hy + 3.2]]);
      if (blink) Ln(hx + 1.6, hy - .6, hx + 5, hy - .6, 1.2, 1, CATEYE);
      else { C.fillStyle = CATEYE; C.beginPath(); C.ellipse(hx + 3.2, hy - .6, 1.9, 1.5, 0, 0, 6.3); C.fill(); C.fillStyle = CATC; C.fillRect(hx + 3, hy - 1.9, .7, 2.6); }
      Ln(hx + 7, hy + 2.6, hx + 12, hy + 1.6, .6, .7, COL.paper); Ln(hx + 7, hy + 3.2, hx + 12, hy + 3.6, .6, .7, COL.paper);
    }
    if (pose === 'bat'){        /* crouched, rump up, one front paw out at whatever is in front of him */
      var bp = still ? .4 : Math.max(0, Math.sin(T * 6 + sd));
      tail([[-15, -10], [-22, -14], [-27, -10 + sw * 3], [-30, -14 + sw * 4]]);
      fillPath([[-16, -12], [-12, -20], [-2, -16], [8, -11], [14, -6], [12, 0], [-14, 0]]);
      S([[10, -5], [16 + bp * 6, -6 - bp * 6]], 3.6, 1, COL.ink); S([[10, -5], [16 + bp * 6, -6 - bp * 6]], 1.8, 1, CATC); head(15, -12);
    } else if (pose === 'loaf'){       /* lying along a shelf top, tail hanging over the edge */
      tail([[-16, -4], [-22, -2], [-24, 8], [-22, 20], [-24 + sw * 3, 30]]);
      ell(0, -6.5, 18, 6.5); ell(21, -1.6, 4.5, 1.8); head(17, -11);
    } else if (pose === 'walk'){
      var ph = c.ph || 0;
      for (var l = 0; l < 4; l++){ var lx = l < 2 ? 9 : -9, sp = Math.sin(ph + l * Math.PI * .5) * 4; S([[lx + (l % 2) * 3, -12], [lx + (l % 2) * 3 + sp, 0]], 3.6, 1, COL.ink); S([[lx + (l % 2) * 3, -12], [lx + (l % 2) * 3 + sp, 0]], 1.6, 1, CATC); }
      tail([[-14, -17], [-22, -22], [-25, -32], [-21 + sw * 2, -39]]);
      ell(0, -15, 15, 6.5); head(16, -21);
      if (c.toy) BANANA(24, -14, .7, .35);   /* carrying it in his mouth */
    } else {                    /* sitting upright, tail wrapped round the front paws, the tip twitching */
      tail([[-12, -2], [-6, 1.5], [4, 1.5], [10 + sw * 1.5, -1 - Math.abs(sw) * 1.5]]);
      fillPath([[9, 0], [-12, 0], [-15, -6], [-13, -14], [-7, -19], [1, -23], [6, -25], [10, -19], [9.5, -10]]);
      Ln(5.5, -11, 5.5, -.5, 1, .8, COL.ink); head(7, -27);
    }
    LW = lw0; C.restore();
  }

  function FIG(f){
    var fc = f.face || 1, x = f.x, y = f.y, m = f.mode || 'stand', P = COL.paper, sq = f.sq || 0, still = reduce.matches;
    C.save(); C.translate(x, y); C.scale(1 + sq * .6, 1 - sq); C.translate(-x, -y);
    if (f.alpha != null) C.globalAlpha = f.alpha;
    var jx = 0, hipY = y - 40, lean = f.lean || 0, bob = 0, o = f.outfit ? OUTFIT[f.outfit] : null, feet = [];
    if (m === 'shiver' && !still) jx = Math.sin(T * 55) * 1.2;
    if (m === 'walk') bob = -Math.abs(Math.sin(f.ph)) * 3.5;
    var seated = (m === 'sit' || m === 'write' || m === 'peer' || m === 'read');
    if (seated) hipY = y - (f.seat || 22);
    var br = still ? 0 : Math.sin(T * 2.3) * 1.1;
    var hx = x + jx, hy = hipY + bob, nx = hx + lean * fc, ny = hy - 26 + br * .4;
    var hcx = nx + fc, hcy = ny - 20;
    if (m === 'write' || m === 'read'){ hcx += fc * 5; hcy += 4; }
    if (m === 'peer'){ hcx += fc * 12; hcy += 6; }
    if (!seated){ var ga = C.globalAlpha; C.fillStyle = COL.ink; C.globalAlpha = ga * .1; C.beginPath(); C.ellipse(x, y + 2, 20, 3.5, 0, 0, 6.3); C.fill(); C.globalAlpha = ga; }
    var s, th, k;
    for (s = 0; s < 2; s++){
      if (m === 'walk'){ var p = f.ph + (s ? Math.PI : 0); th = Math.sin(p) * .55; k = Math.max(0, -Math.cos(p)) * .8; }
      else if (seated){ th = 1.4; k = 1.4 - (s ? .15 : 0); }
      else if (m === 'shiver'){ th = s ? .1 : -.1; k = -.25; }
      else if (m === 'crouch'){ th = s ? .5 : -.2; k = 1; }
      else { th = s ? .08 : -.08; k = 0; }
      var kx = hx + Math.sin(th) * 19 * fc, ky = hy + Math.cos(th) * 19, fx = kx + Math.sin(th - k) * 21 * fc, fy = ky + Math.cos(th - k) * 21;
      if (o) S([[hx, hy], [kx, ky], [fx, fy]], 7, o.legsA || .5, o.legs);
      S([[hx, hy], [kx, ky], [fx, fy], [fx + 6 * fc, fy + .5]], 2.4); feet.push([fx, fy]);
    }
    if (o) feet.forEach(function(q, i){ shoes(o, q[0], q[1], fc, i); });
    if (o) garment(o, hx, hy, nx, ny, fc);
    S([[hx, hy], [(hx + nx) / 2 + fc * 1.5, (hy + ny) / 2], [nx, ny]], 2.6);
    var sw = still ? 0 : Math.sin(T * 6 + (f.ph || 0)) * (4 + (f.wind || 0) * 4), wind = m === 'walk' ? 1 : .35 + (f.wind || 0) * .65;
    if (o && o.scarf){ S([[nx - 3 * fc, ny + 2], [nx - 15 * fc * wind, ny + 6 + sw], [nx - 25 * fc * wind, ny + 3 - sw]], 4.5, .8, o.scarf); S([[nx - 6, ny + 3], [nx + 6, ny + 3]], 4, .8, o.scarf); S([[nx + 3 * fc, ny + 1], [nx + 5 * fc, ny + 11]], 4, .8, o.scarf); }
    S([[nx - 3 * fc, ny + 2], [nx - 15 * fc * wind, ny + 6 + sw], [nx - 25 * fc * wind, ny + 3 - sw]], 2.3);
    S([[nx + 3 * fc, ny + 1], [nx + 5 * fc, ny + 11]], 2);
    var sy = ny + 5;
    for (s = 0; s < 2; s++){
      var ex, ey, wx, wy;
      if (m === 'walk'){ var a = Math.sin(f.ph + (s ? 0 : Math.PI)) * .65; ex = nx + Math.sin(a) * 15 * fc; ey = sy + Math.cos(a) * 15; wx = ex + Math.sin(a + .35) * 14 * fc; wy = ey + Math.cos(a + .35) * 14; if (f.umbrella && s){ ex = nx + 9 * fc; ey = sy + 2; wx = nx + 12 * fc; wy = sy - 12; } }
      else if (f.umbrella && s){ ex = nx + 9 * fc; ey = sy + 2; wx = nx + 12 * fc; wy = sy - 12; }
      else if (m === 'shiver'){ ex = nx + (s ? 11 : 8) * fc; ey = sy + 11; wx = nx - (s ? 6 : 3) * fc; wy = sy + 3; }
      else if (m === 'write'){ if (s){ ex = nx + 14 * fc; ey = sy + 12; wx = nx + 26 * fc + (still ? 0 : Math.sin(T * 14) * 2.5); wy = sy + 17; } else { ex = nx + 10 * fc; ey = sy + 14; wx = nx + 20 * fc; wy = sy + 21; } }
      else if (m === 'read'){ ex = nx + 12 * fc; ey = sy + 13; wx = nx + 22 * fc; wy = sy + 6 + (s ? 0 : 6); }
      else if (m === 'peer'){ ex = nx + 14 * fc; ey = sy + 10; wx = nx + (s ? 26 : 22) * fc; wy = sy + (s ? 4 : 14); }
      else if (m === 'scratch' && s){ ex = nx + 14 * fc; ey = sy - 7; wx = hcx + 7 * fc; wy = hcy - 10 + (still ? 0 : Math.sin(T * 18) * 2); }
      else if (m === 'wave' && s){ ex = nx + 15 * fc; ey = sy - 13; wx = nx + 21 * fc + (still ? 0 : Math.sin(T * 10) * 7); wy = sy - 31; }
      else if (m === 'carry'){ ex = nx + 12 * fc; ey = sy + 12; wx = nx + 22 * fc; wy = sy + 4; }
      else if (m === 'throw' && s){ var an2 = lerp(-2.4, .9, f.k || 0); ex = nx + Math.cos(an2) * 14 * fc; ey = sy + Math.sin(an2) * 14; wx = ex + Math.cos(an2 - .3) * 14 * fc; wy = ey + Math.sin(an2 - .3) * 14; }
      else if (m === 'point' && s){ ex = nx + 14 * fc; ey = sy - 3; wx = nx + 28 * fc; wy = sy - 10; }
      else if (f.mug && s){ ex = nx + 10 * fc; ey = sy + 12; wx = nx + 14 * fc; wy = sy + 2; }
      else if (seated){ ex = nx + (s ? 9 : 6) * fc; ey = sy + 13; wx = nx + (s ? 21 : 18) * fc; wy = sy + 20; }
      else { ex = nx + (s ? 4 : -2) * fc; ey = sy + 15; wx = ex + (s ? 3 : 1) * fc; wy = ey + 14; }
      S([[nx, sy], [ex, ey], [wx, wy]], 2.2);
      if (s && f.hold) f.hold(wx, wy);
      if (s && f.umbrella){ // canopy over the head
        var ux = wx, uy = wy - 46; Ln(wx, wy + 6, ux, uy, 2);
        C.fillStyle = COL.paper; C.beginPath(); C.moveTo(ux - 42, uy + 12); C.quadraticCurveTo(ux, uy - 30, ux + 42, uy + 12); C.closePath(); C.fill();
        S([[ux - 42, uy + 12], [ux - 28, uy - 8], [ux, uy - 16], [ux + 28, uy - 8], [ux + 42, uy + 12]], 2.4);
        S([[ux - 42, uy + 12], [ux - 28, uy + 6], [ux - 14, uy + 12], [ux, uy + 6], [ux + 14, uy + 12], [ux + 28, uy + 6], [ux + 42, uy + 12]], 1.8);
        S([[wx, wy + 6], [wx - 3 * fc, wy + 10]], 2);
      }
      if (s && f.mug && !f.umbrella){ R(wx - 5, wy - 9, 10, 11, 1.6, COL.paper); if (f.togo){ R(wx - 6, wy - 11, 12, 3, 1.4, COL.paper); R(wx - 5, wy - 5, 10, 4, .8, '#d9a441'); } if (!still){ var st = (T * .7) % 1; S([[wx, wy - 12 - st * 8], [wx + 3, wy - 18 - st * 8], [wx - 1, wy - 24 - st * 8]], 1.1, 1 - st); } }
      if (s && m === 'read'){ R(wx - 2, wy - 12, 16, 12, 1.6, COL.paper); Ln(wx + 6, wy - 12, wx + 6, wy, 1.2); }
    }
    var fr = f.hair === 'friend', hsw = still ? 0 : Math.sin(T * 1.3 + (f.ph || 0)) * 1.5;
    if (fr){   /* long hair falling past her shoulders behind; a narrower face */
      S([[hcx - 11 * fc, hcy - 12], [hcx - 16 * fc, hcy - 2], [hcx - 17 * fc, hcy + 14], [hcx - 15 * fc, hcy + 28], [hcx - 18 * fc + hsw, hcy + 40]], 2.2);
      S([[hcx - 13 * fc, hcy + 4], [hcx - 13 * fc, hcy + 22], [hcx - 11 * fc + hsw, hcy + 34]], 1.2, .7);
      var ep = []; for (var ea = 0; ea <= 20; ea++){ var an0 = ea / 20 * 6.283; ep.push([hcx + Math.cos(an0) * 13.5, hcy + Math.sin(an0) * 16]); }
      C.fillStyle = P; C.beginPath(); C.ellipse(hcx, hcy, 13.5, 16, 0, 0, 6.3); C.fill(); S(ep, 2.3);
    } else O(hcx, hcy, 16, 2.4, P);
    if (f.hair){ /* other people: no beanie, their own hair, and plain dot eyes, so the main figure stays himself */
      var hh = f.hair;
      if (hh === 'bun'){ S([[hcx - 16, hcy - 2], [hcx - 10, hcy - 14], [hcx + 4, hcy - 17], [hcx + 15, hcy - 6]], 2.2); O(hcx - 6 * fc, hcy - 19, 6, 2, COL.ink); }
      else if (hh === 'cap'){ S([[hcx - 15, hcy - 5], [hcx - 10, hcy - 15], [hcx + 8, hcy - 16], [hcx + 15, hcy - 6], [hcx - 15, hcy - 5]], 2.2); Ln(hcx + 13 * fc, hcy - 6, hcx + 26 * fc, hcy - 4, 2.4); }
      else if (hh === 'curly'){ for (var cu = -12; cu <= 12; cu += 6) O(hcx + cu, hcy - 14 + Math.abs(cu) * .25, 4.5, 1.6, null); }
      else if (hh === 'friend'){ S([[hcx - 13.5, hcy - 2], [hcx - 11, hcy - 12], [hcx - 2, hcy - 17.5], [hcx + 8, hcy - 14.5], [hcx + 13.5, hcy - 4]], 2.2);
        S([[hcx + 4 * fc, hcy - 17], [hcx + 10 * fc, hcy - 12], [hcx + 13 * fc, hcy - 3]], 1.6); S([[hcx + 4 * fc, hcy - 17], [hcx - 5 * fc, hcy - 14.5], [hcx - 12 * fc, hcy - 7]], 1.6);
        S([[hcx + 11 * fc, hcy - 11], [hcx + 14 * fc, hcy + 2], [hcx + 13.5 * fc, hcy + 18], [hcx + 15 * fc + hsw, hcy + 32]], 2); }
      else if (hh === 'long'){ S([[hcx - 16, hcy + 10], [hcx - 16, hcy - 6], [hcx - 8, hcy - 16], [hcx + 8, hcy - 16], [hcx + 16, hcy - 6], [hcx + 16, hcy + 10]], 2.2); }
      var de = hcx + fc * 3;
      if (!f.back && fr){ var dn2 = f.down || m === 'read';
        if (dn2){ S([[de - 4.6, hcy + 3.2], [de - 3, hcy + 1.8], [de - 1.4, hcy + 3.2]], 1.3); S([[de + 2.4, hcy + 3.2], [de + 4, hcy + 1.8], [de + 5.6, hcy + 3.2]], 1.3); }
        else { C.fillStyle = COL.ink; C.beginPath(); C.ellipse(de - 3, hcy + 2, 1.5, 1.9, 0, 0, 6.3); C.ellipse(de + 4, hcy + 2, 1.5, 1.9, 0, 0, 6.3); C.fill(); }
        Ln(de - 3 + fc * 1.2, hcy + .4, de - 3 + fc * 2.8, hcy - 1.4, 1, .9); Ln(de + 4 + fc * 1.2, hcy + .4, de + 4 + fc * 2.8, hcy - 1.4, 1, .9);
        WASH(de - 5, hcy + 7, 3, 1.6, COL.rose, .55, 3); WASH(de + 7, hcy + 7, 3, 1.6, COL.rose, .55, 4);
        S([[de - 4, hcy + 8.2], [de - 1.5, hcy + 10.6], [de + 1.5, hcy + 11], [de + 4.5, hcy + 8.2]], 1.4); }
      else if (!f.back){ C.fillStyle = COL.ink; C.beginPath(); C.arc(de - 3, hcy + 2, 1.6, 0, 6.3); C.arc(de + 4, hcy + 2, 1.6, 0, 6.3); C.fill();
        if (m === 'read' || f.down) Ln(de - 2, hcy + 9, de + 3, hcy + 9, 1.3); else S([[de - 3, hcy + 8], [de, hcy + 10], [de + 3, hcy + 8]], 1.3); }
      else H(hcx - 12, hcy - 12, 24, 22, 5, .35);   /* the back of a head */
      if (f.clap && !still){ var cp = Math.abs(Math.sin(T * 9)); Ln(nx + 6 * fc, sy + 4, nx + (12 + cp * 6) * fc, sy - 6, 2); Ln(nx + 6 * fc, sy + 4, nx + (20 - cp * 4) * fc, sy - 8, 2); }
      if (f.phone){ R(nx + 12 * fc - 4, sy + 6, 8, 12, 1.4, COL.paper); }
      C.restore(); return;
    }
    S([[hcx - 16, hcy - 4], [hcx - 12, hcy - 15], [hcx, hcy - 20], [hcx + 12, hcy - 15], [hcx + 16, hcy - 4]], 2.4); Ln(hcx - 16, hcy - 4, hcx + 16, hcy - 4, 2);
    O(hcx - 3 * fc, hcy - 23, 3.6, 1.8, P);
    var dx = fc * 1.2, dy = .4, lk = f.look;
    if (lk){ var vx = lk.x - hcx, vy = lk.y - hcy, d = Math.hypot(vx, vy) || 1; dx = vx / d * 2.2; dy = vy / d * 1.8; }
    if (m === 'write' || m === 'peer' || m === 'read'){ dx = fc * 1.6; dy = 1.6; }
    var e1 = hcx + fc * 2 - 3, e2 = hcx + fc * 2 + 5, eY = hcy + 3, blink = !still && (T % 3.6) < .12;
    [e1, e2].forEach(function(ex){
      if (f.shades){ C.fillStyle = COL.ink; C.beginPath(); C.ellipse(ex, eY, 4.4, 3.6, 0, 0, 6.3); C.fill(); }
      else if (blink) Ln(ex - 3, eY, ex + 3, eY, 1.8);
      else { C.fillStyle = P; C.beginPath(); C.ellipse(ex, eY, 3.6, 4.4, 0, 0, 6.3); C.fill(); C.lineWidth = 1.3 * LW; C.strokeStyle = COL.ink; C.stroke(); C.fillStyle = COL.ink; C.beginPath(); C.arc(ex + dx * .7, eY + dy * .8, 1.8, 0, 6.3); C.fill(); }
    });
    if (f.shades) Ln(e1 + 4, eY - 1, e2 - 4, eY - 1, 1.6);
    var brow = f.surprise ? -4 : 0;
    Ln(e1 - 3, eY - 7 + brow, e1 + 3, eY - 8 + brow, 1.5); Ln(e2 - 3, eY - 8 + brow, e2 + 3, eY - 7 + brow, 1.5);
    var mx = hcx + fc * 2 + 1, my = hcy + 10;
    if (m === 'shiver'){ S([[mx - 5, my], [mx - 2.5, my - 1.5], [mx, my], [mx + 2.5, my - 1.5], [mx + 5, my]], 1.4); }
    else if (f.smile || m === 'wave'){ S([[mx - 4, my - 1], [mx, my + 2.5], [mx + 4, my - 1]], 1.6); }
    else if (f.surprise){ O(mx, my + 1, 2.4, 1.4); }
    else Ln(mx - 3, my + 1, mx + 3, my + 1, 1.5);
    if (DECOR && !f.hair && !f.back && !f.noDecor) DECOR(hcx, hcy, fc, f);   /* season and holiday touches (assets/season.js) */
    if (f.breath && !still){ var b = (T * .9) % 1; O(hcx + fc * (24 + b * 14), hcy + 8 - b * 9, 2.5 + b * 5, 1.2, null, 1 - b); }
    if (f.hot){ var dd = still ? .4 : (T * .6) % 1; S([[hcx - fc * 18, hcy - 6 + dd * 14], [hcx - fc * 20, hcy - 1 + dd * 14], [hcx - fc * 18, hcy + 2 + dd * 14]], 1.4, 1 - dd); }
    if (m === 'scratch') TX('?', hcx + fc * 28, hcy - 24 + (still ? 0 : Math.sin(T * 3) * 2), 28);
    C.restore();
  }

  /* ---------- pointer, for eyes that follow you ---------- */
  var mouse = { x: -9999, y: -9999, t: -1e9 };
  addEventListener('pointermove', function(e){ mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = performance.now(); }, { passive: true });
  function lookIn(cv, vw, vh, ox, oy, sc){ // cursor in a canvas's world units, if it moved in the last 2.5 s
    if (performance.now() - mouse.t > 2500) return null;
    var r = cv.getBoundingClientRect();
    if (sc) return { x: (mouse.x - r.left - ox) / sc, y: (mouse.y - r.top - oy) / sc };
    return { x: (mouse.x - r.left) / r.width * vw, y: (mouse.y - r.top) / r.height * vh };
  }

  /* ---------- Portland weather, cached for 15 minutes ---------- */
  var WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=45.52&longitude=-122.68&current=temperature_2m,weather_code,is_day,wind_speed_10m,cloud_cover&timezone=America%2FLos_Angeles&temperature_unit=fahrenheit&wind_speed_unit=mph';
  var wxPromise = null;
  function classify(code){
    if (code === 0) return 'clear';
    if (code === 1 || code === 2) return 'partly';
    if (code === 3) return 'cloudy';
    if (code === 45 || code === 48) return 'fog';
    if (code >= 51 && code <= 57) return 'drizzle';
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if (code >= 95) return 'storm';
    return 'cloudy';
  }
  var WORDS = { clear: 'clear skies', partly: 'partly cloudy', cloudy: 'overcast', fog: 'fog', drizzle: 'drizzle', rain: 'rain', snow: 'snow', storm: 'thunderstorms' };
  function weather(){
    if (wxPromise) return wxPromise;
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem('pdx-wx') || 'null'); } catch (e) {}
    if (cached && Date.now() - cached.at < 15 * 60 * 1000) return (wxPromise = Promise.resolve(cached));
    wxPromise = fetch(WX_URL).then(function(r){ if (!r.ok) throw new Error('weather ' + r.status); return r.json(); }).then(function(j){
      var c = j.current || {};
      var w = { at: Date.now(), kind: classify(c.weather_code), code: c.weather_code, tempF: Math.round(c.temperature_2m), day: c.is_day === 1, wind: c.wind_speed_10m || 0, cloud: c.cloud_cover || 0 };
      try { localStorage.setItem('pdx-wx', JSON.stringify(w)); } catch (e) {}
      return w;
    }).catch(function(){ return cached || null; });
    return wxPromise;
  }
  /* Any places, live: weather, time zone, and today's sunrise and sunset, in one request, cached 15 minutes.
     places: [{ key, lat, lon }] -> Promise of { key: { kind, tempF, day, wind, tz, rise, set } } (rise/set in ms) */
  function wxAt(places){
    var key = 'wx:' + places.map(function(p){ return p.key; }).join('|'), cached = null;
    try { cached = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    if (cached && Date.now() - cached.at < 15 * 60e3) return Promise.resolve(cached.wx);
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + places.map(function(p){ return p.lat; }).join(',') + '&longitude=' + places.map(function(p){ return p.lon; }).join(',') +
      '&current=temperature_2m,weather_code,is_day,wind_speed_10m&daily=sunrise,sunset&forecast_days=1&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto';
    return fetch(url).then(function(r){ return r.json(); }).then(function(j){ var arr = Array.isArray(j) ? j : [j], out = {};
      arr.forEach(function(o, i){ var c = o.current || {}, d = o.daily || {}, off = (o.utc_offset_seconds || 0) * 1000;
        function abs(t){ return t ? Date.parse(t + 'Z') - off : null; }
        out[places[i].key] = { kind: classify(c.weather_code), tempF: Math.round(c.temperature_2m), day: c.is_day === 1, wind: c.wind_speed_10m || 0, tz: o.timezone || 'UTC', rise: abs(d.sunrise && d.sunrise[0]), set: abs(d.sunset && d.sunset[0]) }; });
      try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), wx: out })); } catch (e) {}
      return out; }).catch(function(){ return cached ? cached.wx : {}; });
  }
  /* the local time somewhere, like "9:14 pm" */
  function timeIn(tz){ try { return new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(new Date()).toLowerCase(); } catch (e) { return ''; } }
  /* how far through its day (0 at sunrise, 1 at sunset) or night (negative) a place is */
  function dayFrac(w){ if (!w || !w.rise || !w.set) return null; var n = Date.now(); return (n - w.rise) / (w.set - w.rise); }
  function pdxHour(){ // Portland's local hour, as a decimal
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var h = 0, mi = 0; parts.forEach(function(p){ if (p.type === 'hour') h = +p.value % 24; if (p.type === 'minute') mi = +p.value; });
      return h + mi / 60;
    } catch (e) { return new Date().getHours(); }
  }
  function pdxTime(){ try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }).format(new Date()).toLowerCase(); } catch (e) { return ''; } }

  /* ---------- the sun over Portland (NOAA approximation), and the page tone it sets ---------- */
  var LAT = 45.5152, LON = -122.6784, RAD = Math.PI / 180;
  function sunAlt(d){ // solar altitude in degrees at time d
    var jd = d.getTime() / 864e5 + 2440587.5, n = jd - 2451545, L = (280.46 + .9856474 * n) % 360, g = (357.528 + .9856003 * n) % 360;
    var lam = L + 1.915 * Math.sin(g * RAD) + .02 * Math.sin(2 * g * RAD), eps = 23.439 - 4e-7 * n;
    var dec = Math.asin(Math.sin(eps * RAD) * Math.sin(lam * RAD));
    var ra = Math.atan2(Math.cos(eps * RAD) * Math.sin(lam * RAD), Math.cos(lam * RAD)) / RAD;
    var gmst = (18.697374558 + 24.06570982441908 * n) % 24, lst = (gmst * 15 + LON) % 360, ha = (lst - ra) * RAD;
    return Math.asin(Math.sin(LAT * RAD) * Math.sin(dec) + Math.cos(LAT * RAD) * Math.cos(dec) * Math.cos(ha)) / RAD;
  }
  function crossing(rising){ // today's sunrise or sunset in Portland, found by bisection on a 10-minute scan
    var now = new Date(), day = new Date(now.getTime()); day.setUTCHours(12 + 8, 0, 0, 0); // about local noon
    var t0 = day.getTime() + (rising ? -12 : 0) * 3600e3, prev = sunAlt(new Date(t0));
    for (var k = 1; k <= 72; k++){ var t = t0 + k * 600e3, a = sunAlt(new Date(t)); if ((rising && prev < -.83 && a >= -.83) || (!rising && prev >= -.83 && a < -.83)){ var lo = t - 600e3, hi = t; for (var j = 0; j < 12; j++){ var mid = (lo + hi) / 2, am = sunAlt(new Date(mid)); if ((am >= -.83) === rising) hi = mid; else lo = mid; } return new Date((lo + hi) / 2); } prev = a; }
    return null;
  }
  function phase(){ var a = sunAlt(new Date()), up = sunAlt(new Date(Date.now() + 1800e3)) > a;
    if (a < -6) return 'night'; if (a < 1) return up ? 'dawn' : 'dusk'; if (a < 9) return up ? 'morning' : 'golden'; return 'day'; }
  function fmt(d){ try { return new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }).format(d).toLowerCase(); } catch (e) { return ''; } }
  function sunLine(){ var p = phase(), r = crossing(true), st = crossing(false);
    if (p === 'night' || p === 'dawn') return r ? 'sunrise ' + fmt(r) : ''; return st ? 'sunset ' + fmt(st) : ''; }
  function setTone(){ root.setAttribute('data-sky', phase()); readColors(); }
  setTone(); setInterval(setTone, 5 * 60 * 1000);

  /* ---------- frame clock ---------- */
  function tick(now){ T = reduce.matches ? 2 : now / 1000; boil = reduce.matches ? 0 : Math.floor(now / 125); }
  function use(ctx){ C = ctx; seedN = 0; C.lineCap = 'round'; C.lineJoin = 'round'; }
  function plain(){ return root.classList.contains('plain'); }
  /* size a canvas to its box and set a world transform that fits vw x vh */
  function fit(cv, ctx, vw, vh){
    var dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return false;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)){ cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    ctx.setTransform(dpr * w / vw, 0, 0, dpr * h / vh, 0, 0); ctx.clearRect(0, 0, vw, vh);
    return true;
  }

  window.Ink = {
    pen: function(k){ LW = k || 1; },
    S: S, Ln: Ln, O: O, R: R, H: H, TX: TX, WASH: WASH, FIG: FIG, CAT: CAT, BANANA: BANANA, catAt: catAt,
    ease: ease, cl: cl, lerp: lerp, back: back,
    COL: COL, reduce: reduce, mouse: mouse, lookIn: lookIn,
    weather: weather, wxAt: wxAt, timeIn: timeIn, dayFrac: dayFrac, WORDS: WORDS, pdxHour: pdxHour, pdxTime: pdxTime, sunAlt: sunAlt, phase: phase, sunLine: sunLine,
    tick: tick, use: use, plain: plain, fit: fit,
    decor: function(fn){ DECOR = fn; },
    get T(){ return T; }, get ctx(){ return C; }
  };
})();
