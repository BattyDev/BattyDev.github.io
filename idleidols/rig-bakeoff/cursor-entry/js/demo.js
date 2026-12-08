/**
 * Idle Idols — Cursor bake-off rig controller
 * Hierarchical SVG puppet: blink / breathe(CSS) / idle beats / hype / outfit swap
 */
(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var fxLayer = document.getElementById("fxLayer");
  var app = document.getElementById("app");
  var btns = document.querySelectorAll("[data-outfit-btn]");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!stage) return;

  if (reduced) app.classList.add("is-reduced");

  var state = {
    outfit: "rookie",
    blinking: false,
    hyping: false,
    wink: false,
    hintFaded: false,
    blinkTimer: 0,
    beatTimer: 0,
  };

  /* —— Outfit swap —— */
  function setOutfit(id) {
    if (id !== "rookie" && id !== "debut" && id !== "base") return;
    state.outfit = id;
    stage.setAttribute("data-outfit", id);
    btns.forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-outfit-btn") === id);
    });
  }

  btns.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      setOutfit(b.getAttribute("data-outfit-btn"));
    });
  });

  /* —— Blink —— */
  function blink() {
    if (state.blinking || state.wink || reduced) return;
    state.blinking = true;
    stage.classList.add("is-blink");
    window.setTimeout(function () {
      stage.classList.remove("is-blink");
      state.blinking = false;
    }, 120);
  }

  /* —— Hype (tap) —— */
  function spawnFx(char, cls, x, y) {
    if (reduced || !fxLayer) return;
    var el = document.createElement("span");
    el.className = "fx-particle" + (cls ? " " + cls : "");
    el.textContent = char;
    el.style.left = x + "%";
    el.style.top = y + "%";
    fxLayer.appendChild(el);
    window.setTimeout(function () {
      el.remove();
    }, 950);
  }

  function hype(clientX, clientY) {
    if (state.hyping) return;
    state.hyping = true;
    stage.classList.add("is-hype");
    if (!state.hintFaded) {
      stage.classList.add("is-hint-fade");
      state.hintFaded = true;
    }

    var rect = stage.getBoundingClientRect();
    var x = (((clientX || rect.left + rect.width / 2) - rect.left) / rect.width) * 100;
    var y = (((clientY || rect.top + rect.height * 0.4) - rect.top) / rect.height) * 100;
    spawnFx("♥", "", x, y);
    spawnFx("✦", "spark", x - 8, y + 4);
    spawnFx("✦", "spark", x + 10, y - 2);
    spawnFx("♡", "", x + 4, y - 10);

    window.setTimeout(function () {
      stage.classList.remove("is-hype");
      state.hyping = false;
    }, 450);
  }

  /* —— Idle micro-beat —— */
  function idleBeat() {
    if (reduced || state.hyping) return;
    var roll = Math.random();
    if (roll < 0.45) {
      // flirt wink
      state.wink = true;
      stage.classList.add("is-wink");
      window.setTimeout(function () {
        stage.classList.remove("is-wink");
        state.wink = false;
      }, 380);
    } else {
      // hip / sway accent
      stage.classList.add("is-beat");
      window.setTimeout(function () {
        stage.classList.remove("is-beat");
      }, 900);
    }
  }

  /* —— Pointer on stage —— */
  function onStagePointer(e) {
    e.preventDefault();
    var t = e.changedTouches && e.changedTouches[0];
    var x = t ? t.clientX : e.clientX;
    var y = t ? t.clientY : e.clientY;
    hype(x, y);
  }

  stage.addEventListener("pointerdown", onStagePointer, { passive: false });

  // Block double-tap zoom traps on the stage
  var lastTap = 0;
  stage.addEventListener(
    "touchend",
    function (e) {
      var now = Date.now();
      if (now - lastTap < 320) e.preventDefault();
      lastTap = now;
    },
    { passive: false }
  );

  /* —— Main loop (blink + beat timers) —— */
  function loop(ts) {
    if (!loop._last) loop._last = ts;
    var dt = ts - loop._last;
    loop._last = ts;

    if (!reduced) {
      state.blinkTimer -= dt;
      if (state.blinkTimer <= 0) {
        blink();
        state.blinkTimer = 2400 + Math.random() * 2800;
      }

      state.beatTimer -= dt;
      if (state.beatTimer <= 0) {
        idleBeat();
        state.beatTimer = 22000 + Math.random() * 8000; // ~22–30s
      }
    }

    requestAnimationFrame(loop);
  }

  state.blinkTimer = 1800;
  state.beatTimer = 24000 + Math.random() * 4000;
  setOutfit("rookie");
  requestAnimationFrame(loop);

  // Expose for console / Glow 3–5 experiments
  window.IdleRig = {
    setOutfit: setOutfit,
    hype: hype,
    blink: blink,
    slots: [
      "hair-back",
      "body",
      "lingerie",
      "outfit-torso",
      "outfit-sleeve-L",
      "outfit-sleeve-R",
      "outfit-chest",
      "outfit-waist",
      "outfit-hood",
      "outfit-legs",
      "arm-L",
      "arm-R",
      "head",
      "eyes",
      "hair-front",
      "hairpin",
      "fx",
    ],
  };
})();
