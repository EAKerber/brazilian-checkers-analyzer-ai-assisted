(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { moveToNotation } = CA.notation;
  const { GAME_STATUS } = CA.constants;

  function formatStatus(state) {
    if (state.gameOver) {
      if (state.draw) return "Empate";
      return `Fim de jogo — vencedor: ${state.winner}`;
    }
    if (state.status === GAME_STATUS.PAUSED) return "Pausado";
    return `Em andamento — turno: ${state.turn}`;
  }

  function renderPanel(panelEl, state, selectedMoves) {
    if (!panelEl) return;

    const captureCount = selectedMoves.length > 0 ? selectedMoves[0].captures.length : 0;
    const moveList = selectedMoves.slice(0, 12).map((move, index) => `<li><strong>${index + 1}.</strong> ${moveToNotation(move)}${move.promotion ? " (promoção)" : ""}</li>`).join("");

    panelEl.innerHTML = `
      <div class="panel-section">
        <h2>Estado</h2>
        <div class="status">${formatStatus(state)}</div>
        <div class="meta">Jogadas legais selecionadas: ${selectedMoves.length}</div>
        <div class="meta">Capturas obrigatórias: ${captureCount > 0 ? "sim" : "não"}</div>
      </div>

      <div class="panel-section">
        <h2>Seleção</h2>
        <div class="meta">${state.selected ? `Casa: ${state.selected[0]},${state.selected[1]}` : "Nenhuma casa selecionada"}</div>
      </div>

      <div class="panel-section">
        <h2>Lances disponíveis</h2>
        <ol class="move-list">${moveList || "<li>Nenhum lance selecionado</li>"}</ol>
      </div>

      <div class="panel-section">
        <h2>Histórico</h2>
        <div class="meta">Estados salvos: ${state.history.length}</div>
        <div class="meta">Futuros salvos: ${state.future.length}</div>
      </div>
    `;
  }

  CA.ui = CA.ui || {};
  CA.ui.renderPanel = renderPanel;
})(window);
