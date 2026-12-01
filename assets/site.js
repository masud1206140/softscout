// Phone menu toggle. Without JavaScript the menu simply stays open.
(function () {
  document.documentElement.classList.add("js");
  var side = document.getElementById("side");
  var btn = side && side.querySelector(".menu-btn");
  if (!btn) return;
  var label = btn.querySelector(".menu-label");
  function set(open) {
    side.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    label.textContent = open ? btn.dataset.close : btn.dataset.open;
  }
  btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && side.classList.contains("open")) { set(false); btn.focus(); }
  });
})();

// "Copy address" button on the Contact page (shown only when copying is possible).
(function () {
  var btn = document.querySelector(".copy-btn");
  if (!btn || !navigator.clipboard) return;
  btn.hidden = false;
  var status = document.querySelector(".copy-status");
  var label = btn.textContent;
  btn.addEventListener("click", function () {
    navigator.clipboard.writeText(btn.dataset.copy).then(function () {
      btn.textContent = btn.dataset.done;
      if (status) status.textContent = btn.dataset.done + ": " + btn.dataset.copy;
      setTimeout(function () { btn.textContent = label; }, 2500);
    }, function () {
      // Clipboard blocked: select the address, try the older copy command, else ask for Ctrl+C.
      var r = document.createRange(); r.selectNodeContents(document.getElementById("addr"));
      var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      if (status) status.textContent = ok ? btn.dataset.done + ": " + btn.dataset.copy : btn.dataset.manual;
    });
  });
})();
