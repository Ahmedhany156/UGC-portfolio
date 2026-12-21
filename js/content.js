(function () {
  var T = window.SITE.text || {};
  window.FIELDS.forEach(function (f) {
    var el = f[2] && document.querySelector(f[2]), v = T[f[0]];
    if (!el || v === undefined) return;
    if (el.querySelector(".sc, button")) el.firstChild.nodeValue = v;
    else { el.textContent = v; el.style.whiteSpace = "pre-line"; }
  });
})();
