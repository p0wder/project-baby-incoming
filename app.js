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

  // Optional countdown.
  if (S.dueDate) {
    var due = new Date(S.dueDate + "T00:00:00");
    var days = Math.ceil((due - new Date()) / 86400000);
    var el = document.getElementById("countdown");
    if (days > 1) el.textContent = days + " days to go";
    else if (days === 1) el.textContent = "Any day now!";
    else el.textContent = "Baby is here! 🎉";
    el.hidden = false;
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
