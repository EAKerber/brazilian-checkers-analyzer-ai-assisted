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

  function renderMoveList(moves) {
    if (!moves || !moves.length) return "<li>Nenhum lance encontrado</li>";
    return moves.map((move, index) => `<li><strong>${index + 1}.</strong> ${move.notation || moveToNotation(move.move || move)}${move.move && move.move.promotion ? " (promoção)" : ""} <span class="score">[${move.score ?? ""}]</span></li>`).join("");
  }

  function renderPanel(panelEl, state, selectedMoves) {
    if (!panelEl) return;
    const analysis = state.analysis || {};
    const factors = analysis.lastEvaluation?.factors || {};
    const factorEntries = Object.entries(factors).map(([key, value]) => `<div class="meta">${key}: ${value}</div>`).join("");

    panelEl.innerHTML = `
      <div class="panel-section">
        <h2>Estado</h2>
        <div class="status">${formatStatus(state)}</div>
        <div class="meta">Jogadas legais selecionadas: ${selectedMoves.length}</div>
        <div class="meta">Capturas obrigatórias: ${selectedMoves.length && selectedMoves[0].captures.length > 0 ? "sim" : "não"}</div>
      </div>

      <div class="panel-section">
        <h2>Melhor lance</h2>
        <div class="meta">${analysis.bestMove ? moveToNotation(analysis.bestMove) : "—"}</div>
        <div class="meta">Score: ${analysis.bestScore ?? "—"}</div>
        <div class="meta">Profundidade: ${analysis.depth ?? "—"}</div>
      </div>

      <div class="panel-section">
        <h2>Top 3</h2>
        <ol class="move-list">${renderMoveList(analysis.topMoves)}</ol>
      </div>

      <div class="panel-section">
        <h2>Piores 3</h2>
        <ol class="move-list">${renderMoveList(analysis.bottomMoves)}</ol>
      </div>

      <div class="panel-section">
        <h2>Avaliação</h2>
        <div class="meta">Resumo: ${analysis.lastEvaluation?.summary || "—"}</div>
        <div class="meta">Transposição: ${state.analysis?.transpositionSize ?? "—"}</div>
        ${factorEntries || "<div class='meta'>Aguardando análise.</div>"}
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
