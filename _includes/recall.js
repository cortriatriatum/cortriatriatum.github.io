/* Check yourself: retrieval practice with spaced review, kept in this browser only (localStorage).
   A prompt enters the schedule when the reader grades it: "I had it" pushes the next review out
   (1, 3, 7, 16, 35, 90 days), "Not yet" brings it back tomorrow. Any essay page shows what is due. */
(function () {
  var KEY = "recall:v1", DAY = 864e5, STEPS = [1, 3, 7, 16, 35, 90];
  var all = [];
  try { all = JSON.parse(document.getElementById("recallData").textContent) || []; } catch (e) { all = []; }
  var byId = {}; all.forEach(function (p) { byId[p.id] = p; });
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  function fmt(t) { return new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
  function download(name, type, text) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: type }));
    a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* Due banner: prompts from any essay whose review date has come. */
  (function () {
    var s = load(), now = Date.now(), due = {};
    Object.keys(s).forEach(function (id) { var p = byId[id]; if (p && s[id].due <= now) (due[p.url] = due[p.url] || { t: p.title, n: 0 }).n++; });
    var urls = Object.keys(due); if (!urls.length) return;
    var bar = document.createElement("div"); bar.className = "rc-due"; bar.setAttribute("role", "status");
    bar.appendChild(document.createTextNode("Due for review:"));
    urls.forEach(function (u) { var a = document.createElement("a"); a.href = u + "#recall"; a.textContent = due[u].t + " (" + due[u].n + ")"; bar.appendChild(a); });
    var sheet = document.querySelector(".sheet"); if (sheet) sheet.parentNode.insertBefore(bar, sheet);
  })();

  var sec = document.getElementById("recall"); if (!sec) return;
  var status = sec.querySelector(".rc-status");
  var title = (document.querySelector(".title-block h1") || {}).textContent || document.title;
  var here = location.origin + location.pathname;
  var mine = all.filter(function (p) { return p.essay === sec.dataset.essay; });

  sec.querySelectorAll(".rc").forEach(function (li) {
    var id = li.dataset.id, ta = li.querySelector(".rc-try"), k = "recall:try:" + id;
    try { ta.value = localStorage.getItem(k) || ""; } catch (e) {}
    ta.addEventListener("input", function () { try { localStorage.setItem(k, ta.value); } catch (e) {} });
    var show = li.querySelector(".rc-show"); if (!show) return;
    var ans = li.querySelector(".rc-a"), next = li.querySelector(".rc-next");
    var st = load()[id]; if (st) next.textContent = "Next review " + fmt(st.due);
    show.addEventListener("click", function () {
      var open = ans.hidden; ans.hidden = !open; show.setAttribute("aria-expanded", String(open));
      show.textContent = open ? "Hide answer" : "Show answer";
    });
    li.querySelectorAll("[data-grade]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = load(), cur = s[id] || { n: 0 }, ok = b.dataset.grade === "1";
        cur.n = ok ? Math.min(cur.n + 1, STEPS.length) : 0;
        cur.due = Date.now() + (ok ? STEPS[cur.n - 1] : 1) * DAY;
        s[id] = cur;
        li.querySelectorAll("[data-grade]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        next.textContent = save(s) ? "Next review " + fmt(cur.due) : "This browser is not saving, so no reminder is kept.";
        nudge();
      });
    });
  });

  /* Once every prompt on the page has a grade, one line invites the reader to send their take or their own list. */
  function nudge() {
    var lis = [].slice.call(document.querySelectorAll(".recall li")).filter(function (li) { return li.querySelector("[data-grade]"); });
    if (!lis.length || !lis.every(function (li) { return li.querySelector('[data-grade][aria-pressed="true"]'); })) return;
    if (document.querySelector(".rc-thanks")) return;
    var p = document.createElement("p"); p.className = "rc-thanks"; p.setAttribute("role", "status");
    p.innerHTML = 'Done. If something here changed your mind, or you think I have it wrong, <button type="button" class="rc-link" data-take-now>send me your take</button>. Keep a reading list of your own? <button type="button" class="rc-link" data-open="trade">Trade lists with me</button>.';
    document.querySelector(".recall").appendChild(p);
    p.querySelector("[data-take-now]").addEventListener("click", function () { var b = document.getElementById("takeSend"); if (b) b.click(); });
    p.querySelector('[data-open="trade"]').addEventListener("click", function () { if (window.InkSite) InkSite.openTrade(); });
  }

  /* RFC 5545 asks for lines of at most 75 characters; longer ones continue on a line that starts with a space. */
  function fold(line) { var out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = " " + line.slice(74); } out.push(line); return out.join("\r\n"); }

  /* A calendar event for the next review: a file the reader opens in their own calendar. */
  document.getElementById("rcRemind").addEventListener("click", function () {
    var s = load(), soon = Infinity;
    mine.forEach(function (p) { if (s[p.id] && s[p.id].due < soon) soon = s[p.id].due; });
    if (!isFinite(soon)) soon = Date.now() + 3 * DAY;
    var d = new Date(soon), pad = function (n) { return String(n).padStart(2, "0"); };
    var day = "" + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    var esc = function (t) { return String(t).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); };
    var stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    download("review-" + sec.dataset.essay + ".ics", "text/calendar", [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//cortriatriatum.github.io//recall//EN", "BEGIN:VEVENT",
      "UID:" + stamp + "-" + Math.random().toString(36).slice(2) + "@cortriatriatum.github.io", "DTSTAMP:" + stamp,
      "DTSTART:" + day + "T090000", "DURATION:PT10M",
      "SUMMARY:" + esc("Review: " + title), "URL:" + here + "#recall",
      "DESCRIPTION:" + esc("Five minutes: answer the Check yourself prompts before you look. " + here + "#recall"),
      "END:VEVENT", "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n");
    status.textContent = "Calendar file for " + fmt(soon) + " downloaded.";
  });

  /* Anki: a tab-separated text file (File > Import in Anki). */
  document.getElementById("rcAnki").addEventListener("click", function () {
    var clean = function (t) { return String(t).replace(/[\t\r\n]+/g, " "); };
    var rows = ["#separator:tab", "#html:true", "#tags column:3"];
    mine.filter(function (p) { return p.kind !== "apply"; }).forEach(function (p) {
      rows.push([clean(p.q), clean(p.a + '<br><i>The essay: “' + p.source + '”</i><br><a href="' + location.origin + p.url + '">' + p.title + "</a>"),
        "cortriatriatum " + p.essay].join("\t"));
    });
    download(sec.dataset.essay + "-anki.txt", "text/plain", rows.join("\n") + "\n");
    status.textContent = "Saved. In Anki: File, Import, then pick this file.";
  });

  /* Elaboration: the reader's own context against the essay's claims, as text they paste into their own AI. */
  document.getElementById("rcCopy").addEventListener("click", function () {
    var field = document.getElementById("rcField").value.trim() || "my own field (ask me what it is first)";
    var claims = mine.filter(function (p) { return p.kind !== "apply"; }).map(function (p) { return "- " + p.a; }).join("\n");
    var marks = window.ReaderMarks ? ReaderMarks.list(location.pathname) : [];
    var hl = marks.length ? "\nPassages I highlighted:\n" + marks.map(function (h) { return "> " + h.exact.replace(/\s+/g, " ").trim(); }).join("\n") + "\n" : "";
    var text = 'I am reading "' + title + '" by Rick Mathews (' + here + ").\nIts main claims, in the author's words:\n" + claims +
      "\n" + hl + "\nMy context: " + field + ".\n1. Explain how this argument applies to my context, concretely.\n2. Give the strongest objection someone in my field would raise." +
      "\n3. Say what evidence would show the argument is wrong for my field.\n4. Ask me two questions that test whether I understood it.\n" +
      "Quote the essay where you rely on it. If you cannot open the link, say so instead of guessing what it says.";
    var done = function () { status.textContent = "Copied. Paste it into the AI you use."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() { var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); done(); } catch (e) { status.textContent = "Copy failed; select and copy the text instead."; } t.remove(); }
  });
})();
