(function (global) {
  function glowMult(stage) {
    return Math.pow(1.35, stage);
  }

  function presenceMult(level, per) {
    return 1 + per * (level - 1);
  }

  function cost(c0, r, n) {
    return Math.floor(c0 * Math.pow(r, n - 1));
  }

  function tipPerSec(state, balance) {
    var idol = state.idols[state.featuredId];
    var presence = presenceMult(idol.presenceLevel, balance.presenceMultPerLevel);
    var glow = glowMult(idol.glowStage);
    var agency = state.agency.ringLight ? balance.ringLightMult : 1;
    var tour = 1 + 0.05 * state.meta.tours;
    var hype = state.hypeUntil > Date.now() ? balance.hypeMult : 1;
    var tips = balance.baseTip * presence * glow * agency * tour * hype;
    var merch = 0;
    if (state.agency.merchUnlocked) {
      merch = balance.merchBasePerSec * glow * (1 + 0.04 * (idol.presenceLevel - 1));
    }
    return tips + merch;
  }

  function presenceCost(state, balance) {
    var idol = state.idols[state.featuredId];
    return cost(balance.presenceCost0, balance.presenceCostR, idol.presenceLevel);
  }

  function nextGlowTier(idolData, currentStage) {
    var tiers = idolData.glowTiers;
    for (var i = 0; i < tiers.length; i++) {
      if (tiers[i].stage > currentStage) return tiers[i];
    }
    return null;
  }

  function currentGlowTier(idolData, currentStage) {
    var tiers = idolData.glowTiers;
    var found = tiers[0];
    for (var i = 0; i < tiers.length; i++) {
      if (tiers[i].stage <= currentStage) found = tiers[i];
    }
    return found;
  }

  function glowCosts(nextTier, balance) {
    // Cost index by how many glow jumps completed (0-based next jump)
    var jumpIndex = 1;
    if (nextTier.stage === 1) jumpIndex = 1;
    else if (nextTier.stage === 3) jumpIndex = 2;
    else if (nextTier.stage === 5) jumpIndex = 3;
    return {
      coins: cost(balance.glowCoinCost0, balance.glowCoinCostR, jumpIndex),
      hearts: cost(balance.glowHeartCost0, balance.glowHeartCostR, jumpIndex)
    };
  }

  function format(n) {
    if (!isFinite(n)) return "0";
    var abs = Math.abs(n);
    if (abs < 1000) return (Math.floor(n * 10) / 10).toString();
    var units = ["", "K", "M", "B", "T"];
    var u = 0;
    var v = n;
    while (Math.abs(v) >= 1000 && u < units.length - 1) {
      v /= 1000;
      u++;
    }
    return v.toFixed(v >= 100 ? 0 : 1) + units[u];
  }

  global.IdleEconomy = {
    tipPerSec: tipPerSec,
    presenceCost: presenceCost,
    nextGlowTier: nextGlowTier,
    currentGlowTier: currentGlowTier,
    glowCosts: glowCosts,
    glowMult: glowMult,
    format: format
  };
})(window);
