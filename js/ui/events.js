(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function bindUI({ boardEl, newGameEl, undoEl, pauseEl, onCellClick, onNewGame, onUndo, onTogglePause }) {
    if (boardEl) {
      boardEl.addEventListener("click", (event) => {
        const target = event.target.closest("[data-x][data-y]");
        if (!target) return;
        onCellClick(Number(target.dataset.x), Number(target.dataset.y));
      });
    }

    if (newGameEl) newGameEl.addEventListener("click", onNewGame);
    if (undoEl) undoEl.addEventListener("click", onUndo);
    if (pauseEl) pauseEl.addEventListener("click", onTogglePause);
  }

  CA.ui = CA.ui || {};
  CA.ui.bindUI = bindUI;
})(window);
