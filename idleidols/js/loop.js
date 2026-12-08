(function (global) {
  function applyElapsed(state, balance, seconds) {
    if (seconds <= 0) return { coins: 0, fans: 0, capped: false };
    var cappedSec = Math.min(seconds, balance.offlineCapSeconds);
    var hypeUntil = state.hypeUntil;
    state.hypeUntil = 0; // offline ignores active hype
    var offlineRate = IdleEconomy.tipPerSec(state, balance) * balance.offlineFactor;
    state.hypeUntil = hypeUntil;
    var gained = offlineRate * cappedSec;
    state.coins += gained;
    var fansGain = gained * balance.fansPerCoin;
    state.fans += fansGain;
    state.totalTips += gained;
    if (state.fans >= balance.merchFansGate) state.agency.merchUnlocked = true;
    return { coins: gained, fans: fansGain, capped: seconds > balance.offlineCapSeconds };
  }

  function tick(state, balance, dtMs) {
    var dt = Math.max(0, Math.min(dtMs, 1000)) / 1000;
    var rate = IdleEconomy.tipPerSec(state, balance);
    var gained = rate * dt;
    state.coins += gained;
    state.fans += gained * balance.fansPerCoin;
    state.totalTips += gained;
    if (state.fans >= balance.merchFansGate) state.agency.merchUnlocked = true;
    state.lastTick = Date.now();
    return gained;
  }

  global.IdleLoop = {
    applyElapsed: applyElapsed,
    tick: tick
  };
})(window);
