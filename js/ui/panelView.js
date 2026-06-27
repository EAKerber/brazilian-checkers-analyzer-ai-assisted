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

  function renderFactorList(factors) {
    if (!factors || !factors.length) return "<div class='meta'>Sem fatores detalhados.</div>";
    return factors.map((factor) => `<div class="factor ${factor.value >= 0 ? "positive" : "negative"}">${factor.label}: ${factor.value}</div>`).join("");
  }

  function renderBullets(items, empty = "—") {
    if (!items || !items.length) return `<li>${empty}</li>`;
    return items.map((item) => `<li>${item}</li>`).join("");
  }

  function renderPanel(panelEl, state, selectedMoves) {
    if (!panelEl) return;

    const analysis = state.analysis || {};
    const factors = analysis.lastEvaluation?.factors || {};
    const factorEntries = Object.entries(factors).map(([key, value]) => `<div class="meta">${key}: ${value}</div>`).join("");

    const positionExplanation = CA.analysis.explainEvaluation(analysis.lastEvaluation);
    const pv = CA.analysis.summarizePrincipalVariation(analysis.principalVariation || []);
    const alternatives = CA.analysis.summarizeAlternatives(analysis.topMoves || [], analysis.bottomMoves || []);
    const moveReport = CA.analysis.explainMoveReport(analysis.lastMoveReport);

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
        <h2>Variante principal</h2>
        <div class="meta">${pv.notation}</div>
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
        <h2>Leitura da posição</h2>
        <div class="meta">Resumo: ${positionExplanation.summary || "—"}</div>
        <div class="meta">Score: ${positionExplanation.score ?? "—"}</div>
        <div class="meta">Mobilidade do lado a mover: ${positionExplanation.mobility ?? "—"}</div>
        <div class="factor-list">${renderFactorList(positionExplanation.factors)}</div>
      </div>

      <div class="panel-section">
        <h2>Último lance</h2>
        <div class="meta">${moveReport?.headline || "Nenhum lance recente"}</div>
        <div class="meta">${moveReport?.body || "Jogue uma posição para receber uma explicação."}</div>
        ${analysis.lastMoveReport ? `<ul class="move-list">${renderBullets(analysis.lastMoveReport.reasons)}</ul>` : ""}
      </div>

      <div class="panel-section">
        <h2>Histórico</h2>
        <div class="meta">Estados salvos: ${state.history.length}</div>
        <div class="meta">Futuros salvos: ${state.future.length}</div>
        <div class="meta">Transposição: ${state.analysis?.transpositionSize ?? "—"}</div>
      </div>
    `;
  }

  CA.ui = CA.ui || {};
  CA.ui.renderPanel = renderPanel;
})(window);
