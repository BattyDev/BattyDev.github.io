(function (global) {
  function Stage(root) {
    this.root = root;
    this.body = root.querySelector("[data-stage-body]");
    this.video = root.querySelector("[data-stage-video]");
    this.eyesShut = root.querySelector("[data-stage-eyes]");
    this.fx = root.querySelector("[data-stage-fx]");
    this.floatLayer = root.querySelector("[data-stage-float]");
    this.blinkTimer = 0;
    this.blinking = false;
    this.usingVideo = false;
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this._arms();
  }

  Stage.prototype._arms = function () {
    var self = this;
    if (this.reduced) {
      this.root.classList.add("is-reduced");
      return;
    }
    var loop = function () {
      // Blink plates only matter on still portraits
      if (!self.usingVideo) {
        self.blinkTimer -= 16;
        if (self.blinkTimer <= 0 && !self.blinking) {
          self._blink();
          self.blinkTimer = 2800 + Math.random() * 3200;
        }
      }
      self._raf = requestAnimationFrame(loop);
    };
    this.blinkTimer = 2000;
    this._raf = requestAnimationFrame(loop);
  };

  Stage.prototype._blink = function () {
    if (!this.eyesShut || !this.eyesShut.getAttribute("src")) return;
    var self = this;
    this.blinking = true;
    this.root.classList.add("is-blink");
    setTimeout(function () {
      self.root.classList.remove("is-blink");
      self.blinking = false;
    }, 110);
  };

  Stage.prototype.setArt = function (tier) {
    var self = this;
    var wantVideo = !!(tier.idleVideo && !this.reduced);

    if (this.body) this.body.src = tier.art;

    if (this.eyesShut) {
      if (!wantVideo && tier.eyesShut) {
        this.eyesShut.src = tier.eyesShut;
        this.eyesShut.hidden = false;
      } else {
        this.eyesShut.removeAttribute("src");
        this.eyesShut.hidden = true;
      }
    }

    if (this.fx) {
      if (!wantVideo && tier.fx) {
        this.fx.src = tier.fx;
        this.fx.hidden = false;
      } else {
        this.fx.hidden = true;
      }
    }

    if (!this.video) {
      this.usingVideo = false;
      this.root.classList.remove("has-video");
      return;
    }

    if (!wantVideo) {
      this._stopVideo();
      return;
    }

    // Cheap Grok placeholder loop — still is poster/fallback
    this.usingVideo = true;
    this.root.classList.add("has-video");
    if (this.body) this.body.classList.add("is-poster");

    var nextSrc = tier.idleVideo;
    var abs = new URL(nextSrc, window.location.href).href;
    if (this.video.src !== abs) {
      this.video.src = nextSrc;
      this.video.load();
    }
    this.video.hidden = false;
    var play = this.video.play();
    if (play && play.catch) {
      play.catch(function () {
        // Autoplay blocked or decode fail → stay on still
        self._stopVideo();
      });
    }
  };

  Stage.prototype._stopVideo = function () {
    this.usingVideo = false;
    this.root.classList.remove("has-video");
    if (this.body) this.body.classList.remove("is-poster");
    if (!this.video) return;
    this.video.pause();
    this.video.removeAttribute("src");
    this.video.load();
    this.video.hidden = true;
  };

  Stage.prototype.hype = function () {
    var self = this;
    this.root.classList.add("is-hype");
    this._spawn("+♥", "heart");
    setTimeout(function () {
      self.root.classList.remove("is-hype");
    }, 420);
  };

  Stage.prototype.celebrateGlow = function () {
    var self = this;
    this.root.classList.add("is-glowup");
    for (var i = 0; i < 8; i++) {
      setTimeout(function () {
        self._spawn("✦", "spark");
      }, i * 60);
    }
    setTimeout(function () {
      self.root.classList.remove("is-glowup");
    }, 1400);
  };

  Stage.prototype.floatCoins = function (amount) {
    if (amount <= 0) return;
    this._spawn("+" + IdleEconomy.format(amount), "coin");
  };

  Stage.prototype._spawn = function (text, kind) {
    if (!this.floatLayer) return;
    var el = document.createElement("span");
    el.className = "floater floater--" + kind;
    el.textContent = text;
    el.style.left = 30 + Math.random() * 40 + "%";
    this.floatLayer.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 900);
  };

  global.IdleStage = Stage;
})(window);
