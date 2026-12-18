/* Private highlights. A reader selects text and presses Highlight; it is kept in their own browser
   (localStorage), so every reader has their own copy of the page and nobody sees anyone else's.
   A highlight is saved as its text plus a little text on each side, so it finds its place again
   after the page reloads, and survives most small edits to the essay. Exposes window.ReaderMarks. */
(function () {
  if (window.ReaderMarks) return;
  var PRE = "hl:v1:", CTX = 32, attached = [];
  function load(key) { try { return JSON.parse(localStorage.getItem(PRE + key)) || []; } catch (e) { return []; } }
  function store(key, list) { try { localStorage.setItem(PRE + key, JSON.stringify(list)); return true; } catch (e) { return false; } }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  /* The text of a container, as one string with a map back to its text nodes; skips the parts named by "skip". */
  function index(root, skip) {
    var nodes = [], text = "", w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentNode; return (skip && p.closest && p.closest(skip)) || p.closest("script,style,textarea,button") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    for (var n; (n = w.nextNode());) { nodes.push({ n: n, s: text.length }); text += n.nodeValue; }
    return { nodes: nodes, text: text };
  }
  /* Where a saved highlight sits now: the occurrence of its text whose neighbours match best. */
  function locate(text, h) {
    var best = -1, score = -1, i = text.indexOf(h.exact);
    while (i !== -1) {
      var pre = text.slice(Math.max(0, i - CTX), i), suf = text.slice(i + h.exact.length, i + h.exact.length + CTX), s = 0, k;
      for (k = 1; k <= Math.min(pre.length, h.prefix.length) && pre[pre.length - k] === h.prefix[h.prefix.length - k]; k++) s++;
      for (k = 0; k < Math.min(suf.length, h.suffix.length) && suf[k] === h.suffix[k]; k++) s++;
      if (s > score) { score = s; best = i; }
      i = text.indexOf(h.exact, i + 1);
    }
    return best;
  }
  function wrap(ix, start, end, id, first) {
    ix.nodes.forEach(function (rec) {
      var a = Math.max(start, rec.s), b = Math.min(end, rec.s + rec.n.nodeValue.length);
      if (a >= b || !rec.n.nodeValue.slice(a - rec.s, b - rec.s).trim()) return;
      var node = rec.n;
      if (b - rec.s < node.nodeValue.length) node.splitText(b - rec.s);
      if (a - rec.s > 0) node = node.splitText(a - rec.s);
      var m = document.createElement("mark"); m.className = "hl"; m.dataset.hl = id; m.tabIndex = -1;
      if (first) { m.id = "hl-" + id; first = false; }
      node.parentNode.insertBefore(m, node); m.appendChild(node);
    });
  }
  function unwrap(root, id) {
    root.querySelectorAll('mark.hl[data-hl="' + id + '"]').forEach(function (m) {
      var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize();
    });
  }

  /* One floating button for the whole page: "Highlight" over a fresh selection, "Remove" over a highlight. */
  var btn = document.createElement("button");
  btn.type = "button"; btn.className = "hl-btn"; btn.hidden = true; document.body.appendChild(btn);
  var pending = null;
  function place(rect) {
    btn.style.top = (rect.bottom + window.scrollY + 8) + "px";
    btn.style.left = Math.max(8, Math.min(rect.left + window.scrollX + rect.width / 2 - 45, document.documentElement.clientWidth - 110)) + "px";
    btn.hidden = false;
  }
  function hide() { btn.hidden = true; pending = null; }
  btn.addEventListener("mousedown", function (e) { e.preventDefault(); });
  btn.addEventListener("click", function () {
    if (!pending) return hide();
    var a = pending.a;
    if (pending.remove) {
      var list = load(a.key).filter(function (h) { return h.id !== pending.remove; });
      store(a.key, list); unwrap(a.root, pending.remove);
    } else {
      var h = pending.h, ix = index(a.root, a.skip), at = locate(ix.text, h), l2 = load(a.key);
      if (at < 0) return hide();
      l2.push(h);
      if (!store(a.key, l2)) { btn.textContent = "This browser is not saving"; return; }
      wrap(ix, at, at + h.exact.length, h.id, true);
      var s = window.getSelection(); if (s) s.removeAllRanges();
    }
    a.onChange && a.onChange(); hide();
  });

  function owner(node) {
    for (var i = 0; i < attached.length; i++) { var a = attached[i];
      if (a.root.contains(node) && !(a.skip && (node.nodeType === 1 ? node : node.parentNode).closest(a.skip))) return a; }
    return null;
  }
  function fromSelection() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return hide();
    var r = sel.getRangeAt(0), a = owner(r.startContainer);
    if (!a || a !== owner(r.endContainer)) return hide();
    /* Offsets from the text nodes the selection touches, so a word, a line or a triple-clicked paragraph all work. */
    var ix = index(a.root, a.skip), s = -1, e = -1;
    ix.nodes.forEach(function (rec) {
      if (!r.intersectsNode(rec.n)) return;
      var len = rec.n.nodeValue.length;
      if (s < 0) s = rec.s + (rec.n === r.startContainer ? r.startOffset : 0);
      e = rec.s + (rec.n === r.endContainer ? r.endOffset : len);
    });
    if (s < 0 || e <= s) return hide();
    var exact = ix.text.slice(s, e);
    if (exact.trim().length < 3) return hide();
    pending = { a: a, h: { id: uid(), exact: exact, prefix: ix.text.slice(Math.max(0, s - CTX), s), suffix: ix.text.slice(e, e + CTX), at: Date.now() } };
    btn.textContent = "Highlight"; place(r.getBoundingClientRect());
  }
  var t; document.addEventListener("selectionchange", function () { clearTimeout(t); t = setTimeout(fromSelection, 250); });
  document.addEventListener("click", function (e) {
    var m = e.target.closest && e.target.closest("mark.hl");
    if (!m) { if (e.target !== btn && window.getSelection().isCollapsed) hide(); return; }
    var sel = window.getSelection(); if (sel && !sel.isCollapsed) return;
    var a = owner(m); if (!a) return;
    pending = { a: a, remove: m.dataset.hl }; btn.textContent = "Remove highlight"; place(m.getBoundingClientRect());
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });

  window.ReaderMarks = {
    /* Restore this page's highlights inside root, and let the reader add more. */
    attach: function (root, key, opts) {
      opts = opts || {};
      var a = { root: root, key: key, skip: opts.skip || "", onChange: opts.onChange };
      attached.push(a);
      var ix = index(root, a.skip), list = load(key), spans = [];
      list.forEach(function (h) { var at = locate(ix.text, h); if (at >= 0) spans.push({ s: at, e: at + h.exact.length, id: h.id }); });
      spans.sort(function (x, y) { return y.s - x.s; }).forEach(function (sp) { wrap(index(root, a.skip), sp.s, sp.e, sp.id, true); });
      return a;
    },
    list: function (key) { return load(key); },
    clear: function (key) {
      attached.forEach(function (a) { if (a.key === key) { load(key).forEach(function (h) { unwrap(a.root, h.id); }); } });
      store(key, []); attached.forEach(function (a) { if (a.key === key && a.onChange) a.onChange(); });
    },
    markdown: function (key, title, url) {
      return "## " + title + "\n" + url + "\n\n" + load(key).map(function (h) { return "> " + h.exact.replace(/\s+/g, " ").trim(); }).join("\n\n") + "\n";
    }
  };
})();

/* Send Rick your take: opens the site's contact form (Formspree, already on every page) with the reader's
   own answers and highlights filled in. They see and can edit all of it; nothing goes until they press Send. */
window.SendTake = function (title, text) {
  var dlg = document.getElementById("contactDlg");
  if (!dlg || !window.InkSite) { if (navigator.clipboard) navigator.clipboard.writeText(text); alert("Copied. Use the Contact link to send it."); return; }
  window.InkSite.openContact();
  var ta = dlg.querySelector("textarea"), subj = dlg.querySelector('input[name="_subject"]'), status = dlg.querySelector(".status");
  var max = parseInt(ta.getAttribute("maxlength") || "5000", 10);
  if (text.length > max) text = text.slice(0, max - 40) + "\n[shortened to fit the form]";
  if (!ta.value.trim() || confirm("Replace what is already in the message box with your take?")) ta.value = text;
  if (subj) { var was = subj.value; subj.value = "Reader's take: " + title;
    dlg.addEventListener("close", function () { subj.value = was; }, { once: true }); }
  if (status) status.textContent = "Your take is filled in. Edit anything you like; nothing is sent until you press Send.";
};
