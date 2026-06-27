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

  function renderHeatmapSummary(analysis) {
    const summary = CA.analysis.summarizeHeatmap(analysis.heatmap || []);
    if (!summary || !summary.items || !summary.items.length) return "<div class='meta'>Sem mapa de ameaças relevante.</div>";
    return `
      <div class="meta">${summary.label}</div>
      <ul class="move-list">
        ${summary.items.map((cell) => `<li>${cell.square}: ${cell.label} <span class="score">[${cell.value}]</span></li>`).join("")}
      </ul>
    `;
  }

  function renderPanel(panelEl, state, selectedMoves) {
    if (!panelEl) return;

    const analysis = state.analysis || {};
    const factors = analysis.lastEvaluation?.factors || {};
    const weightedFactors = analysis.lastEvaluation?.weightedFactors || {};
    const factorEntries = Object.entries(factors).map(([key, value]) => `<div class="meta">${key}: ${value}</div>`).join("");
    const weightedEntries = Object.entries(weightedFactors).map(([key, value]) => `<div class="meta">${key} (ponderado): ${Math.round(value)}</div>`).join("");

    const positionExplanation = CA.analysis.explainEvaluation(analysis.lastEvaluation);
    const pv = CA.analysis.summarizePrincipalVariation(analysis.principalVariation || []);
    const alternatives = CA.analysis.summarizeAlternatives(analysis.topMoves || [], analysis.bottomMoves || []);
    const moveReport = CA.analysis.explainMoveReport(analysis.lastMoveReport);
    const opening = analysis.opening || { name: "Abertura não identificada", description: "Aguarde alguns lances." };
    const theme = analysis.theme || { name: "Equilibrado", description: "Tema padrão." };
    const threats = CA.analysis.summarizeThreatAnnotations(analysis);

    panelEl.innerHTML = `
      <div class="panel-section">
        <h2>Estado</h2>
        <div class="status">${formatStatus(state)}</div>
        <div class="meta">Jogadas legais selecionadas: ${selectedMoves.length}</div>
        <div class="meta">Último lance: ${state.lastMove ? (state.lastMove.notation || moveToNotation(state.lastMove)) : "—"}</div>
        <div class="meta">Abertura: <strong>${opening.name}</strong></div>
        <div class="meta">${opening.description || ""}</div>
        <div class="meta">Tema: <strong>${theme.name}</strong></div>
        <div class="meta">${theme.description || ""}</div>
      </div>

      <div class="panel-section">
        <h2>Posição</h2>
        <div class="meta">${positionExplanation?.summary || "Sem resumo"}</div>
        <div class="meta">Score: ${positionExplanation?.score ?? "—"}</div>
        <div class="meta">Mobilidade: ${positionExplanation?.mobility ?? "—"}</div>
        <div class="factor-list">${renderFactorList(positionExplanation?.factors || [])}</div>
        ${factorEntries}
        ${weightedEntries}
      </div>

      <div class="panel-section">
        <h2>Variante principal</h2>
        <div class="meta">${pv.label || "Variante principal"}</div>
        <div class="meta">${pv.notation || "—"}</div>
      </div>

      <div class="panel-section">
        <h2>Melhores e piores lances</h2>
        <div class="subsection">
          <h3>Top 3</h3>
          <ol class="move-list">${renderMoveList(analysis.topMoves || [])}</ol>
        </div>
        <div class="subsection">
          <h3>Piores 3</h3>
          <ol class="move-list">${renderMoveList(analysis.bottomMoves || [])}</ol>
        </div>
      </div>

      <div class="panel-section">
        <h2>Último lance</h2>
        <div class="status">${moveReport?.headline || "Sem lance recente"}</div>
        <div class="meta">${moveReport?.body || "Jogue uma posição para receber uma explicação."}</div>
      </div>

      <div class="panel-section">
        <h2>Avisos / Tensão</h2>
        <ul class="move-list">${renderBullets(threats, "Nenhum alerta")}</ul>
        ${renderHeatmapSummary(analysis)}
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
