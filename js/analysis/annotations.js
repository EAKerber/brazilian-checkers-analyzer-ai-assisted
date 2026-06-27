(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function normalizeDelta(delta) {
    return Math.max(0, Number.isFinite(delta) ? delta : 0);
  }

  function classifyMoveQuality(deltaToBest) {
    const delta = normalizeDelta(deltaToBest);
    if (delta <= 15) return { label: "Excelente", className: "quality-excellent", emoji: "★", description: "praticamente a melhor continuação" };
    if (delta <= 45) return { label: "Boa", className: "quality-good", emoji: "✓", description: "ainda dentro de uma faixa muito forte" };
    if (delta <= 100) return { label: "Imprecisão", className: "quality-inaccuracy", emoji: "!", description: "perdeu parte da vantagem da posição" };
    if (delta <= 200) return { label: "Erro", className: "quality-blunder", emoji: "×", description: "deu uma melhora significativa ao oponente" };
    return { label: "Erro Grave", className: "quality-catastrophe", emoji: "☠", description: "a posição piorou muito" };
  }

  function factorDirection(value) {
    if (value > 0) return "favorece as brancas";
    if (value < 0) return "favorece as pretas";
    return "neutro";
  }

  function factorLabel(key) {
    const labels = {
      material: "material",
      mobility: "mobilidade",
      center: "controle do centro",
      promotionThreat: "ameaça de promoção",
      safety: "segurança",
    };
    return labels[key] || key;
  }

  function factorSummary(factors = {}) {
    return Object.entries(factors).map(([key, value]) => ({
      key,
      label: factorLabel(key),
      value,
      direction: factorDirection(value),
    }));
  }

  function movePathToSegments(move, idPrefix = "move", meta = {}) {
    if (!move || !Array.isArray(move.path) || move.path.length < 2) return [];
    const segments = [];
    for (let i = 0; i < move.path.length - 1; i += 1) {
      segments.push({
        id: `${idPrefix}-${i}`,
        from: move.path[i],
        to: move.path[i + 1],
        move,
        type: move.captures?.length ? "capture" : "quiet",
        role: meta.role || "pv",
        rank: meta.rank ?? 0,
      });
    }
    return segments;
  }

  function normalizeCandidateMove(item) {
    return item?.move || item || null;
  }

  function buildArrowAnnotations(line = [], options = {}) {
    const limit = options.limit ?? 3;
    const arrows = [];
    line.slice(0, limit).forEach((move, index) => {
      arrows.push(...movePathToSegments(move, `pv-${index}`, { role: "pv", rank: index + 1 }));
    });
    return arrows;
  }

  function buildCandidateArrowAnnotations(moves = [], options = {}) {
    const limit = options.limit ?? 3;
    const role = options.role || "candidate";
    const arrows = [];
    moves.slice(0, limit).forEach((item, index) => {
      const move = normalizeCandidateMove(item);
      if (!move) return;
      const path = Array.isArray(move.path) && move.path.length > 1 ? move.path : [move.from, move.to];
      if (path.length < 2) return;

      arrows.push({
        id: `${role}-${index}`,
        from: path[0],
        to: path[path.length - 1],
        move,
        type: move.captures?.length ? "capture" : "quiet",
        role,
        rank: index + 1,
      });
    });
    return arrows;
  }

  function buildHeatmapAnnotations(heatmap = []) {
    return heatmap.slice(0, 8).map((cell) => ({
      square: `${String.fromCharCode(97 + cell.x)}${8 - cell.y}`,
      value: cell.value,
      label: cell.label,
      kind: cell.kind,
    }));
  }

  function summarizeThreatAnnotations(analysis = {}) {
    const items = [];
    if (analysis.opening?.name) items.push(`Abertura detectada: ${analysis.opening.name}`);
    if (analysis.theme?.name) items.push(`Tema sugerido: ${analysis.theme.name}`);
    if (analysis.lastMoveReport?.headline) items.push(analysis.lastMoveReport.headline);

    const heatmapSummary = CA.analysis.summarizeHeatmap(analysis.heatmap || []);
    if (heatmapSummary?.items?.length) {
      heatmapSummary.items.forEach((cell) => {
        items.push(`${cell.square}: ${cell.label} (${cell.value})`);
      });
    }

    return items;
  }

  CA.analysis = CA.analysis || {};
  CA.analysis.classifyMoveQuality = classifyMoveQuality;
  CA.analysis.factorSummary = factorSummary;
  CA.analysis.movePathToSegments = movePathToSegments;
  CA.analysis.buildArrowAnnotations = buildArrowAnnotations;
  CA.analysis.buildCandidateArrowAnnotations = buildCandidateArrowAnnotations;
  CA.analysis.buildHeatmapAnnotations = buildHeatmapAnnotations;
  CA.analysis.summarizeThreatAnnotations = summarizeThreatAnnotations;
})(window);
