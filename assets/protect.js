// Discourages saving, printing and copying. Deterrent only — see README.
(function () {
  const block = (e) => { e.preventDefault(); e.stopPropagation(); return false; };

  document.addEventListener("contextmenu", block);
  document.addEventListener("dragstart", block);
  document.addEventListener("selectstart", block);
  document.addEventListener("copy", block);

  document.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if (mod && ["s", "p", "c", "u", "a"].includes(k)) return block(e);
    if (mod && e.shiftKey && ["i", "j", "c", "s"].includes(k)) return block(e);
    if (k === "f12" || k === "printscreen") return block(e);
  }, true);

  // Blank the page if the browser's print dialog is opened from the menu
  window.addEventListener("beforeprint", () => document.body.classList.add("no-print"));
  window.addEventListener("afterprint", () => document.body.classList.remove("no-print"));
})();
