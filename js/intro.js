/* js/intro.js - "Stop the Scroll": flashing words -> a wall of the creator's photos slams up -> name + Enter (iris close).
   Text comes from js/config.js; photos are images/gallery-1..6.jpg. Plays once per visit (gate.js); Skip + Esc close it. */
(function () {
  var S = window.SITE, root = document.getElementById("intro"), html = document.documentElement;
  if (!root) return;
  var WORDS = ((S.text || {}).introWords || "REAL CURLS REAL REVIEWS.").split(/\s+/).filter(Boolean);                    // edit the flashing words here
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, timers = [], cards = "";
  for (var i = 1; i <= 6; i++) cards += '<i style="--i:' + i + ';background-image:url(images/gallery-' + i + '.jpg)"></i>';
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-label", "Welcome to " + S.name + "'s portfolio");
  root.innerHTML = '<div class="words" id="ivWords" aria-hidden="true"></div><div class="wall" aria-hidden="true">' + cards + '</div><div class="shade"></div>' +
    '<button id="skip" type="button" class="iv-skip">Skip ✕</button>' +
    '<div class="center"><h2 class="iv-name"><span class="n1">' + S.firstName + '</span> <span class="n2">' + S.lastName + '</span></h2>' +
    '<p class="iv-tag">' + S.tagline + '</p><button id="enter" type="button" class="iv-enter">Enter the site →</button></div>';
  var wEl = document.getElementById("ivWords");
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function start() {
    clear(); html.classList.add("intro-on"); root.className = "intro run"; root.style.display = ""; wEl.textContent = "";
    if (reduce) { root.classList.add("wall-on", "named", "show"); return; }
    WORDS.forEach(function (w, k) { at(250 + k * 450, function () { wEl.textContent = w; wEl.classList.remove("pop"); void wEl.offsetWidth; wEl.classList.add("pop"); }); });
    at(2400, function () { root.classList.add("wall-on"); });
    at(3600, function () { root.classList.add("named"); });
    at(4700, function () { root.classList.add("show"); try { document.getElementById("enter").focus({ preventScroll: true }); } catch (e) {} });
  }
  function finish(quick) {
    if (!html.classList.contains("intro-on")) return;
    clear(); try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    root.classList.add("leaving");
    setTimeout(function () { document.dispatchEvent(new Event("intro:done")); }, quick || reduce ? 0 : 450);
    setTimeout(function () {
      html.classList.remove("intro-on"); root.classList.remove("run", "wall-on", "named", "show", "leaving"); root.style.display = "none";
      var h1 = document.querySelector("#home h1"); if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    }, quick || reduce ? 0 : 900);
  }
  document.getElementById("enter").addEventListener("click", function () { finish(); });
  document.getElementById("skip").addEventListener("click", function () { finish(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && html.classList.contains("intro-on")) finish(true); });
  var rep = document.getElementById("replay-intro");
  if (rep) rep.addEventListener("click", function () { scrollTo(0, 0); start(); });
  if (html.classList.contains("intro-on")) start(); else root.style.display = "none";
})();
