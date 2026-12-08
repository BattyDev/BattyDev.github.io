(function (global) {
  var SAVE_KEY = "idleIdols.save.v1";

  function fresh(balance, idolsData) {
    var starter = idolsData.starterId;
    var idols = {};
    idolsData.idols.forEach(function (idol) {
      idols[idol.id] = {
        presenceLevel: 1,
        glowStage: 0,
        unlocked: idol.id === starter
      };
    });
    return {
      version: 1,
      coins: balance.startingCoins,
      hearts: balance.startingHearts,
      fans: 0,
      featuredId: starter,
      idols: idols,
      agency: {
        ringLight: false,
        merchUnlocked: false,
        tutorialStep: 0
      },
      meta: { tours: 0, spark: 0 },
      hypeUntil: 0,
      lastTick: Date.now(),
      totalTips: 0,
      stats: { hypes: 0, glowUps: 0 }
    };
  }

  function load(balance, idolsData) {
    try {
      var raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return fresh(balance, idolsData);
      var data = JSON.parse(raw);
      if (!data || data.version !== 1) return fresh(balance, idolsData);
      // Fill any missing idol slots from data file
      idolsData.idols.forEach(function (idol) {
        if (!data.idols[idol.id]) {
          data.idols[idol.id] = {
            presenceLevel: 1,
            glowStage: 0,
            unlocked: idol.id === idolsData.starterId
          };
        }
      });
      return data;
    } catch (e) {
      return fresh(balance, idolsData);
    }
  }

  function save(state) {
    state.lastTick = Date.now();
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  }

  function reset(balance, idolsData) {
    var s = fresh(balance, idolsData);
    save(s);
    return s;
  }

  function applyUnlocks(state, idolsData) {
    var newly = [];
    idolsData.idols.forEach(function (meta) {
      var st = state.idols[meta.id];
      if (!st || st.unlocked) return;
      var rule = meta.unlock;
      if (!rule) return;
      var ok = false;
      if (rule.type === "mikaGlowAtLeast") {
        var mika = state.idols.mika_aoi;
        ok = !!(mika && mika.glowStage >= rule.stage);
      }
      if (ok) {
        st.unlocked = true;
        newly.push(meta);
      }
    });
    return newly;
  }

  global.IdleState = {
    SAVE_KEY: SAVE_KEY,
    fresh: fresh,
    load: load,
    save: save,
    reset: reset,
    applyUnlocks: applyUnlocks
  };
})(window);
