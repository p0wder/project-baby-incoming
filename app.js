(function () {
  var S = window.SITE || {};

  // Payment cards: fill from config, hide any with no handle.
  document.querySelectorAll(".card[data-method]").forEach(function (card) {
    var m = S[card.dataset.method];
    if (!m || !m.handle) return;
    card.hidden = false;
    card.querySelector("[data-handle]").textContent = m.handle;
    var qr = card.querySelector("[data-qr]");
    if (m.qr) qr.src = m.qr; else qr.remove();
    var link = card.querySelector("[data-link]");
    if (link) { if (m.link) link.href = m.link; else link.remove(); }
    card.querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () { copy(m.handle); });
    });
  });

  if (S.recipientName) {
    document.querySelectorAll(".recipient").forEach(function (el) { el.textContent = S.recipientName; });
  }

  // Optional live countdown.
  if (S.dueDate) {
    var due = new Date(S.dueDate + "T00:00:00");
    var box = document.getElementById("countdown");
    var label = box.querySelector(".countdown__label span");
    if (label) label.textContent = "(due " + due.toLocaleDateString("en-US", { month: "long", day: "numeric" }) + ")";
    var parts = {}; box.querySelectorAll("[data-cd]").forEach(function (el) { parts[el.dataset.cd] = el; });
    box.hidden = false;
    var tick = function () {
      var ms = due - new Date();
      if (ms <= 0) {
        box.querySelector(".countdown__grid").hidden = true;
        box.querySelector(".countdown__done").hidden = false;
        return clearInterval(iv);
      }
      var t = Math.floor(ms / 1000);
      parts.d.textContent = Math.floor(t / 86400);
      parts.h.textContent = String(Math.floor(t / 3600) % 24).padStart(2, "0");
      parts.m.textContent = String(Math.floor(t / 60) % 60).padStart(2, "0");
      parts.s.textContent = String(t % 60).padStart(2, "0");
    };
    var iv = setInterval(tick, 1000); tick();
  }

  var toast = document.getElementById("toast"), timer;
  function show(msg) {
    toast.textContent = msg; toast.classList.add("is-on");
    clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { show("Copied " + text); }, fallback);
    } else fallback();
    function fallback() {
      var t = document.createElement("textarea"); t.value = text; document.body.appendChild(t);
      t.select(); try { document.execCommand("copy"); show("Copied " + text); } catch (e) { show(text); }
      t.remove();
    }
  }
})();
