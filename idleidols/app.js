(function () {
  var CLAIM_LINES = [
    "Mika practiced her peace sign in the mirror. It was devastating.",
    "A regular tipped 'for the star pin.' Priorities.",
    "Chat spammed uwu. You allowed it. Once.",
    "She almost fell asleep on stream. Fans donated blankets (coins).",
    "Sera didn't smile for free. Chat paid anyway.",
    "Someone tipped Sera 'for the smirk tax.' Accurate."
  ];

  function $(sel) {
    return document.querySelector(sel);
  }

  function boot(balance, idolsData) {
    var app = $("#app");
    IdleInput.lockGestures(app);

    var state = IdleState.load(balance, idolsData);
    var stage = new IdleStage($("#stage"));
    var ui = new IdleUI({
      app: app,
      coins: $("[data-coins]"),
      fans: $("[data-fans]"),
      hearts: $("[data-hearts]"),
      rate: $("[data-rate]"),
      idolName: $("[data-idol-name]"),
      glowLabel: $("[data-glow-label]"),
      presenceLabel: $("[data-presence-label]"),
      hypeBtn: $("[data-hype]"),
      buyPresence: $("[data-buy-presence]"),
      buyRing: $("[data-buy-ring]"),
      buyGift: $("[data-buy-gift]"),
      buyGlow: $("[data-buy-glow]"),
      merchRow: $("[data-merch]"),
      roster: $("[data-roster]"),
      claimModal: $("[data-claim]"),
      claimBody: $("[data-claim-body]"),
      toast: $("[data-toast]")
    });

    function featuredMeta() {
      return idolsData.idols.find(function (i) {
        return i.id === state.featuredId;
      });
    }

    function refreshStage() {
      var meta = featuredMeta();
      var idol = state.idols[state.featuredId];
      var tier = IdleEconomy.currentGlowTier(meta, idol.glowStage);
      stage.setArt(tier);
    }

    function checkUnlocks(announce) {
      var newly = IdleState.applyUnlocks(state, idolsData);
      if (announce && newly.length) {
        newly.forEach(function (meta) {
          ui.toast(meta.name + " joined the agency");
        });
      }
      return newly;
    }

    function render() {
      checkUnlocks(false);
      ui.render(state, balance, idolsData);
    }

    function persist() {
      IdleState.save(state);
    }

    // Offline claim if away > 20s
    var awaySec = Math.max(0, (Date.now() - (state.lastTick || Date.now())) / 1000);
    if (awaySec > 20) {
      var result = IdleLoop.applyElapsed(state, balance, awaySec);
      if (result.coins > 0.5) {
        ui.showClaim(result, CLAIM_LINES[Math.floor(Math.random() * CLAIM_LINES.length)]);
      }
      persist();
    }

    refreshStage();
    render();
    ui.bindTabs();

    $("[data-claim-close]").addEventListener("click", function () {
      ui.hideClaim();
    });

    function doHype() {
      state.hypeUntil = Date.now() + balance.hypeDurationMs;
      state.stats.hypes += 1;
      stage.hype();
      if (Math.random() < balance.hypeHeartChance) {
        state.hearts += 1;
        ui.toast("+1♥ from chat");
      }
      render();
      persist();
      if (navigator.vibrate) navigator.vibrate(8);
    }

    $("[data-hype]").addEventListener("pointerdown", function (e) {
      e.preventDefault();
      doHype();
    });
    $("#stage").addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) return;
      e.preventDefault();
      doHype();
    });

    $("[data-buy-presence]").addEventListener("click", function () {
      var c = IdleEconomy.presenceCost(state, balance);
      if (state.coins < c) return;
      state.coins -= c;
      state.idols[state.featuredId].presenceLevel += 1;
      stage.floatCoins(0);
      ui.toast("Presence up");
      render();
      persist();
    });

    $("[data-buy-ring]").addEventListener("click", function () {
      if (state.agency.ringLight || state.coins < balance.ringLightCost) return;
      state.coins -= balance.ringLightCost;
      state.agency.ringLight = true;
      ui.toast("Ring light on — she looks cuter already");
      render();
      persist();
    });

    $("[data-buy-gift]").addEventListener("click", function () {
      if (state.coins < balance.giftHeartCost) return;
      state.coins -= balance.giftHeartCost;
      state.hearts += balance.giftHearts;
      ui.toast("+" + balance.giftHearts + "♥");
      render();
      persist();
    });

    $("[data-buy-glow]").addEventListener("click", function () {
      var meta = featuredMeta();
      var idol = state.idols[state.featuredId];
      var next = IdleEconomy.nextGlowTier(meta, idol.glowStage);
      if (!next) return;
      var costs = IdleEconomy.glowCosts(next, balance);
      if (state.coins < costs.coins || state.hearts < costs.hearts) return;
      state.coins -= costs.coins;
      state.hearts -= costs.hearts;
      idol.glowStage = next.stage;
      state.stats.glowUps += 1;
      refreshStage();
      stage.celebrateGlow();
      ui.toast("Glow " + next.stage + " — " + next.name);
      checkUnlocks(true);
      render();
      persist();
      if (navigator.vibrate) navigator.vibrate([12, 40, 12]);
    });

    $("[data-roster]").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-idol]");
      if (!btn || btn.disabled) return;
      state.featuredId = btn.getAttribute("data-idol");
      refreshStage();
      render();
      persist();
    });

    $("[data-reset]").addEventListener("click", function () {
      if (!confirm("Reset agency save? This cannot be undone.")) return;
      state = IdleState.reset(balance, idolsData);
      refreshStage();
      render();
      ui.toast("Fresh debut");
    });

    var last = performance.now();
    var acc = 0;
    function frame(now) {
      var dt = now - last;
      last = now;
      IdleLoop.tick(state, balance, dt);
      acc += dt;
      if (acc > 250) {
        render();
        acc = 0;
      }
      if (acc > 0 && Math.floor(now / 5000) !== Math.floor((now - dt) / 5000)) {
        persist();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) persist();
      else state.lastTick = Date.now();
    });
  }

  Promise.all([
    fetch("data/balance.json?v=1").then(function (r) {
      return r.json();
    }),
    fetch("data/idols.json?v=2").then(function (r) {
      return r.json();
    })
  ])
    .then(function (pair) {
      boot(pair[0], pair[1]);
    })
    .catch(function (err) {
      console.error(err);
      document.body.innerHTML =
        "<p style='padding:2rem;font-family:sans-serif'>Failed to load Idle Idols data. Check console.</p>";
    });
})();
