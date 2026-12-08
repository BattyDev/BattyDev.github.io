(function (global) {
  function UI(els) {
    this.els = els;
  }

  UI.prototype.bindTabs = function (onTab) {
    var tabs = this.els.app.querySelectorAll("[data-tab]");
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-tab");
        tabs.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        document.querySelectorAll("[data-panel]").forEach(function (p) {
          p.hidden = p.getAttribute("data-panel") !== id;
        });
        onTab && onTab(id);
      });
    });
  };

  UI.prototype.render = function (state, balance, idolsData) {
    var idolMeta = idolsData.idols.find(function (i) {
      return i.id === state.featuredId;
    });
    var idol = state.idols[state.featuredId];
    var tier = IdleEconomy.currentGlowTier(idolMeta, idol.glowStage);
    var next = IdleEconomy.nextGlowTier(idolMeta, idol.glowStage);
    var rate = IdleEconomy.tipPerSec(state, balance);
    var f = IdleEconomy.format;

    this.els.coins.textContent = f(state.coins);
    this.els.fans.textContent = f(state.fans);
    this.els.hearts.textContent = f(state.hearts);
    this.els.rate.textContent = f(rate) + "/s";
    this.els.idolName.textContent = idolMeta.name;
    this.els.glowLabel.textContent = "Glow " + idol.glowStage + " · " + tier.name;
    this.els.presenceLabel.textContent = "Presence Lv " + idol.presenceLevel;

    var hyped = state.hypeUntil > Date.now();
    this.els.hypeBtn.classList.toggle("is-hot", hyped);
    this.els.hypeBtn.textContent = hyped ? "HYPED" : "HYPE";

    // Upgrades
    var presenceCost = IdleEconomy.presenceCost(state, balance);
    this.els.buyPresence.textContent = "Train Presence — " + f(presenceCost) + " coins";
    this.els.buyPresence.disabled = state.coins < presenceCost;

    if (!state.agency.ringLight) {
      this.els.buyRing.hidden = false;
      this.els.buyRing.textContent = "Buy Ring Light — " + balance.ringLightCost + " coins";
      this.els.buyRing.disabled = state.coins < balance.ringLightCost;
    } else {
      this.els.buyRing.hidden = true;
    }

    this.els.buyGift.textContent = "Gift snacks — " + balance.giftHeartCost + " coins → +" + balance.giftHearts + "♥";
    this.els.buyGift.disabled = state.coins < balance.giftHeartCost;

    if (next) {
      var costs = IdleEconomy.glowCosts(next, balance);
      this.els.buyGlow.hidden = false;
      this.els.buyGlow.textContent =
        "Glow up to " + next.name + " — " + f(costs.coins) + " coins + " + costs.hearts + "♥";
      this.els.buyGlow.disabled = state.coins < costs.coins || state.hearts < costs.hearts;
    } else {
      this.els.buyGlow.hidden = true;
    }

    var merchText = state.agency.merchUnlocked
      ? "Merch Desk online — fans are buying photocards."
      : "Merch Desk unlocks at " + f(balance.merchFansGate) + " fans (" + f(state.fans) + " now).";
    this.els.app.querySelectorAll("[data-merch]").forEach(function (el) {
      el.textContent = merchText;
    });

    this.els.roster.innerHTML = "";
    idolsData.idols.forEach(function (meta) {
      var st = state.idols[meta.id];
      var card = document.createElement("button");
      card.type = "button";
      card.className = "roster-card" + (meta.id === state.featuredId ? " is-active" : "");
      card.disabled = !st.unlocked;
      card.dataset.idol = meta.id;
      var sub;
      if (st.unlocked) {
        sub = meta.archetype + " · Glow " + st.glowStage + (meta.rating ? " · " + meta.rating : "");
      } else if (meta.unlock && meta.unlock.type === "mikaGlowAtLeast") {
        sub = "Locked — Glow Mika to " + meta.unlock.stage + "+";
      } else {
        sub = "Locked";
      }
      card.innerHTML = "<strong>" + meta.name + "</strong><span>" + sub + "</span>";
      this.els.roster.appendChild(card);
    }, this);
  };

  UI.prototype.showClaim = function (result, line) {
    var modal = this.els.claimModal;
    this.els.claimBody.textContent =
      "While you were away: +" +
      IdleEconomy.format(result.coins) +
      " coins, +" +
      IdleEconomy.format(result.fans) +
      " fans." +
      (result.capped ? " (offline cap hit)" : "") +
      "\n" +
      line;
    modal.hidden = false;
  };

  UI.prototype.hideClaim = function () {
    this.els.claimModal.hidden = true;
  };

  UI.prototype.toast = function (msg) {
    var t = this.els.toast;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(this._toastTimer);
    var self = this;
    this._toastTimer = setTimeout(function () {
      t.hidden = true;
    }, 1800);
  };

  global.IdleUI = UI;
})(window);
