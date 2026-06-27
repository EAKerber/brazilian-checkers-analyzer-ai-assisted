(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { SIDES, PIECES } = CA.constants;

  function oppositeSide(side) {
    return side === SIDES.WHITE ? SIDES.BLACK : SIDES.WHITE;
  }

  function key(x, y) {
    return `${x},${y}`;
  }

  function classifyIntensity(value) {
    if (value >= 8) return "high";
    if (value >= 4) return "medium";
    if (value >= 1) return "low";
    return "none";
  }

  function buildThreatHeatmap(board, side, options = {}) {
    const opponent = oppositeSide(side);
    const legalMoves = CA.moveGenerator.generateLegalMoves(board, opponent, options);
    const squareScores = new Map();

    for (const move of legalMoves) {
      const landingWeight = 1 + (move.captures?.length || 0) * 2 + (move.promotion ? 2 : 0);
      const targetKey = key(move.to[0], move.to[1]);
      squareScores.set(targetKey, (squareScores.get(targetKey) || 0) + landingWeight);

      if (Array.isArray(move.path)) {
        for (let i = 0; i < move.path.length - 1; i += 1) {
          const [sx, sy] = move.path[i];
          const segmentKey = key(sx, sy);
          squareScores.set(segmentKey, Math.max(squareScores.get(segmentKey) || 0, 0.5));
        }
      }

      for (const [cx, cy] of move.captures || []) {
        const capturedPiece = board[cy]?.[cx] || PIECES.EMPTY;
        const captureWeight = Math.abs(capturedPiece) === PIECES.WHITE_KING ? 3 : 2;
        squareScores.set(key(cx, cy), (squareScores.get(key(cx, cy)) || 0) + captureWeight);
      }
    }

    const maxValue = Math.max(1, ...squareScores.values());
    const heatmap = [];

    for (let y = 0; y < board.length; y += 1) {
      for (let x = 0; x < board[y].length; x += 1) {
        const raw = squareScores.get(key(x, y)) || 0;
        if (!raw) continue;
        const normalized = Math.round((raw / maxValue) * 100);
        heatmap.push({
          x,
          y,
          value: normalized,
          raw,
          level: classifyIntensity(raw),
          kind: normalized >= 70 ? "critical" : normalized >= 35 ? "warning" : "soft",
          label: normalized >= 70 ? "ameaça crítica" : normalized >= 35 ? "ameaça relevante" : "pressão leve",
        });
      }
    }

    heatmap.sort((a, b) => b.value - a.value || a.y - b.y || a.x - b.x);
    return heatmap;
  }

  function buildLineHeatmap(line = [], options = {}) {
    const limit = options.limit ?? line.length;
    const heatmap = [];
    line.slice(0, limit).forEach((move, index) => {
      const path = Array.isArray(move.path) && move.path.length > 1 ? move.path : [move.from, move.to];
      const intensity = Math.max(20, 100 - index * 18);
      path.forEach(([x, y], pathIndex) => {
        heatmap.push({
          x,
          y,
          value: Math.max(20, intensity - pathIndex * 12),
          raw: intensity,
          level: index === 0 ? "high" : index === 1 ? "medium" : "low",
          kind: move.captures?.length ? "capture-line" : "quiet-line",
          label: pathIndex === 0 ? "linha principal" : "continuação",
        });
      });
    });
    return heatmap;
  }

  function summarizeHeatmap(heatmap = []) {
    if (!heatmap.length) {
      return {
        label: "Sem ameaças destacadas",
        items: [],
      };
    }

    const items = heatmap.slice(0, 6).map((cell) => ({
      square: `${String.fromCharCode(97 + cell.x)}${8 - cell.y}`,
      value: cell.value,
      label: cell.label,
    }));

    return {
      label: "Casas mais tensionadas",
      items,
    };
  }

  CA.analysis = CA.analysis || {};
  CA.analysis.buildThreatHeatmap = buildThreatHeatmap;
  CA.analysis.buildLineHeatmap = buildLineHeatmap;
  CA.analysis.summarizeHeatmap = summarizeHeatmap;
})(window);
