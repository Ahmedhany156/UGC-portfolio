/* js/gate.js - decides if the intro plays (once per visit). Runs first, in <head>, so the page never flashes. */
try { if (!sessionStorage.getItem("introSeen")) document.documentElement.classList.add("intro-on"); }
catch (e) { document.documentElement.classList.add("intro-on"); }
