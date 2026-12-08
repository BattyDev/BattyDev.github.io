(function (global) {
  function lockGestures(app) {
    document.addEventListener(
      "gesturestart",
      function (e) {
        e.preventDefault();
      },
      { passive: false }
    );
    document.addEventListener(
      "dblclick",
      function (e) {
        e.preventDefault();
      },
      { passive: false }
    );

    app.addEventListener(
      "touchmove",
      function (e) {
        if (e.target.closest("[data-scroll]")) return;
        if (e.target.closest("#stage") || e.target.closest(".topbar")) {
          e.preventDefault();
        }
      },
      { passive: false }
    );
  }

  global.IdleInput = { lockGestures: lockGestures };
})(window);
