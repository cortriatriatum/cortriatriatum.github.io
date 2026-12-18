/* Essay pages: wire the reader's highlights panel and "Send Rick your take" (needs highlights.js first). */
(function () {
  var view = document.getElementById("view-revised"), sec = document.getElementById("reader");
  if (!view || !sec || !window.ReaderMarks) return;
  var key = location.pathname, title = (document.querySelector(".title-block h1") || {}).textContent || document.title;
  var here = location.origin + location.pathname, list = sec.querySelector(".hl-list"), none = sec.querySelector(".hl-none"), status = sec.querySelector(".hl-status");
  function render() {
    var hs = ReaderMarks.list(key); list.innerHTML = ""; none.hidden = hs.length > 0;
    hs.forEach(function (h) {
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "#hl-" + h.id; a.textContent = h.exact.replace(/\s+/g, " ").trim();
      a.addEventListener("click", function (e) { var m = document.getElementById("hl-" + h.id); if (!m) return; e.preventDefault();
        m.scrollIntoView({ behavior: "smooth", block: "center" }); m.classList.add("flash"); setTimeout(function () { m.classList.remove("flash"); }, 1200); });
      li.appendChild(a); list.appendChild(li);
    });
  }
  /* Only the essay's own text can be highlighted, not the sections under it. */
  ReaderMarks.attach(view, key, { skip: ".recall,.reader,.refs,.cite,.transfer,.coda", onChange: render });
  render();
  document.getElementById("hlCopy").addEventListener("click", function () {
    var md = ReaderMarks.markdown(key, title, here);
    (navigator.clipboard ? navigator.clipboard.writeText(md) : Promise.reject()).then(function () { status.textContent = "Copied."; }, function () { status.textContent = "Could not copy here."; });
  });
  document.getElementById("hlClear").addEventListener("click", function () {
    if (ReaderMarks.list(key).length && confirm("Remove all your highlights on this essay? This cannot be undone.")) { ReaderMarks.clear(key); status.textContent = "Cleared."; }
  });
  document.getElementById("takeSend").addEventListener("click", function () {
    var parts = ['On "' + title + '" (' + here + ")", ""];
    var answered = [];
    document.querySelectorAll("#recall .rc").forEach(function (li) {
      var v = (li.querySelector(".rc-try") || {}).value; if (!v || !v.trim()) return;
      answered.push((li.dataset.kind === "apply" ? "My own case: " : "Q: ") + li.querySelector(".rc-q").textContent.trim() + "\nMe: " + v.trim());
    });
    if (answered.length) parts.push("What I took from it:", answered.join("\n\n"), "");
    var hs = ReaderMarks.list(key);
    if (hs.length) parts.push("Passages I highlighted:", hs.map(function (h) { return "> " + h.exact.replace(/\s+/g, " ").trim(); }).join("\n"), "");
    parts.push("My thoughts: ");
    SendTake(title, parts.join("\n"));
  });
})();
