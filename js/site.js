/* js/site.js - builds the page from js/config.js: texts, video phones, brands, links, scroll reveal. */
(function () {
  var S = window.SITE, d = document, $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  d.documentElement.classList.add("js");
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var slug = function (t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  var ICONS = {
    mail: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M13 17h22v14H13zM13.5 17.5 24 26l10.5-8.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    instagram: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="11" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="24" cy="24" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="35" cy="13" r="2.6" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/></svg>'
  };
  $$("[data-site]").forEach(function (e) { e.textContent = S[e.dataset.site] || ""; });
  $$("[data-site-line]").forEach(function (e) { if (!S[e.dataset.siteLine]) e.hidden = true; });
  $$("[data-icon]").forEach(function (e) { e.className = "ic"; e.innerHTML = ICONS[e.dataset.icon]; });
  $$("[data-link]").forEach(function (a) {
    var k = a.dataset.link, v = S[k];
    if (!v) { a.hidden = true; var ln = a.closest("[data-link-line]"); if (ln) ln.hidden = true; return; }
    a.href = k === "email" ? "mailto:" + v + "?subject=Collab%20inquiry" : v;
    var h = $("[data-handle]", a) || (a.dataset.handle ? a : null);
    if (h) h.textContent = k === "email" ? v : v.replace(/\/+$/, "").split("/").pop().replace(/^@?/, "@");
  });
  function list(id, items, tag) { var el = d.getElementById(id); el.innerHTML = items.map(function (t) { return "<" + (tag || "li") + ">" + esc(t) + "</" + (tag || "li") + ">"; }).join(""); }
  list("about-list", S.about); list("svc-list", S.services); list("steps", S.process); list("why-text", S.why, "p");

  $$(".vrow").forEach(function (row) {
    var items = S.videos[row.dataset.row] || [];
    if (!items.length) { row.hidden = true; return; }
    $(".phones", row).innerHTML = items.map(function (v) {
      return '<figure class="ph"><div class="frame"><div class="scr">' +
        (v.src ? '<video playsinline preload="none" poster="' + esc(v.poster || "") + '" data-src="' + esc(v.src) + '"></video><button class="play" type="button" aria-label="Play video: ' + esc(v.title) + '">▶</button>'
               : '<img src="' + esc(v.poster) + '" alt="' + esc(v.title) + '" loading="lazy">') + '</div></div><figcaption>' + esc(v.title) + '</figcaption></figure>';
    }).join("");
  });
  if ($$(".vrow:not([hidden])").length === 0) { var n = $('[data-nav="videos"]'); if (n) n.hidden = true; }
  $$(".play").forEach(function (b) {
    var v = $("video", b.parentNode);
    b.addEventListener("click", function () {
      if (!v.src) v.src = v.dataset.src;
      if (v.paused) { $$("video").forEach(function (o) { if (o !== v) { o.pause(); } }); v.play(); b.style.display = "none"; v.controls = true; }
    });
    v.addEventListener("pause", function () { b.style.display = ""; });
  });

  d.getElementById("brands").innerHTML = (S.brands || []).map(function (b) {
    return '<figure class="brand"><div class="logo"><img src="logos/' + slug(b) + '.png" alt="' + esc(b) + '" loading="lazy" onerror="this.replaceWith(document.createTextNode(this.alt))"></div><figcaption>' + esc(b) + '</figcaption></figure>';
  }).join("");

  // moving "Amira" background: endless sideways drift + a slower/faster up-down parallax per row on scroll
  $$(".track").forEach(function (t) { var u = '<span>' + t.dataset.w + '</span>', o = ''; for (var k = 0; k < 8; k++) o += u; t.innerHTML = o; });
  var rows = $$(".bgrow"), tick = false;
  if (rows.length && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { rows.forEach(function (r, i) { r.style.setProperty("--py", (-scrollY * (0.08 + i * 0.07)).toFixed(1) + "px"); }); tick = false; });
    }, { passive: true });
  }
  var P = S.photos || [];
  function pola(p) { return '<figure class="pola"><img src="' + esc(p.src) + '" alt="' + esc(p.title) + '" loading="lazy"><figcaption>' + esc(p.title) + '</figcaption></figure>'; }
  d.getElementById("pol-top").innerHTML = P.slice(0, 3).map(pola).join("");
  d.getElementById("pol-bot").innerHTML = P.slice(3).map(pola).join("");
  $$(".ht,.tri,.polas,.phones,.brands,#steps").forEach(function (c) {          // children fade up one after another
    c.classList.add("stag"); [].forEach.call(c.children, function (k, i) { k.style.setProperty("--i", i); });
  });
  function reveal() {
    var rv = $$(".rv");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .08 });
      rv.forEach(function (e) { io.observe(e); });
      setTimeout(function () { rv.forEach(function (e) { e.classList.add("in"); }); }, 6000);
    } else rv.forEach(function (e) { e.classList.add("in"); });
  }
  if (d.documentElement.classList.contains("intro-on")) d.addEventListener("intro:done", reveal, { once: true }); else reveal();   // wait for the intro to finish
})();
