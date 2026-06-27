(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { PIECES, SIDES, BOARD_SIZE } = CA.constants;
  const { generateLegalMoves } = CA.moveGenerator;
  const CENTER = new Set(["2,2","3,2","4,2","5,2","2,3","3,3","4,3","5,3","2,4","3,4","4,4","5,4","2,5","3,5","4,5","5,5"]);

  const DEFAULT_WEIGHTS = {
    material: 100,
    mobility: 3,
    center: 6,
    promotionThreat: 20,
    safety: 2,
  };

  function pieceValue(piece) {
    switch (piece) {
      case PIECES.WHITE_MAN: return 100;
      case PIECES.WHITE_KING: return 180;
      case PIECES.BLACK_MAN: return -100;
      case PIECES.BLACK_KING: return -180;
      default: return 0;
    }
  }

  function materialScore(board) {
    let score = 0;
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) score += pieceValue(board[y][x]);
    }
    return score;
  }

  function mobilityScore(board) {
    const white = generateLegalMoves(board, SIDES.WHITE).length;
    const black = generateLegalMoves(board, SIDES.BLACK).length;
    return (white - black) * 3;
  }

  function centerScore(board) {
    let score = 0;
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const piece = board[y][x];
        if (piece === PIECES.EMPTY) continue;
        if (CENTER.has(`${x},${y}`)) score += piece > 0 ? 6 : -6;
      }
    }
    return score;
  }

  function promotionThreatScore(board) {
    let score = 0;
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const piece = board[y][x];
        if (piece === PIECES.WHITE_MAN && y === 1) score += 20;
        if (piece === PIECES.BLACK_MAN && y === 6) score -= 20;
      }
    }
    return score;
  }

  function safetyScore(board) {
    let score = 0;
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const piece = board[y][x];
        if (piece === PIECES.EMPTY) continue;
        const edge = x === 0 || x === 7 || y === 0 || y === 7 ? 1 : 0;
        score += (piece > 0 ? -2 : 2) * edge;
      }
    }
    return score;
  }

  function resolveThemeWeights(options = {}) {
    if (options.weights) return { ...DEFAULT_WEIGHTS, ...options.weights };

    const theme =
      options.theme ||
      (options.themeId && CA.data && CA.data.getTheme ? CA.data.getTheme(options.themeId) : null) ||
      (CA.data && CA.data.getTheme ? CA.data.getTheme("balanced") : null);

    return { ...DEFAULT_WEIGHTS, ...(theme?.weights || {}) };
  }

  function evaluatePosition(board, side, options = {}) {
    const raw = {
      material: materialScore(board),
      mobility: mobilityScore(board),
      center: centerScore(board),
      promotionThreat: promotionThreatScore(board),
      safety: safetyScore(board),
    };

    const weights = resolveThemeWeights(options);
    const weighted = {
      material: raw.material * (weights.material / 100),
      mobility: raw.mobility * weights.mobility,
      center: raw.center * weights.center,
      promotionThreat: raw.promotionThreat * weights.promotionThreat,
      safety: raw.safety * weights.safety,
    };

    const total = weighted.material + weighted.mobility + weighted.center + weighted.promotionThreat + weighted.safety;
    const score = side === SIDES.WHITE ? total : -total;
    const legalMoves = generateLegalMoves(board, side, options);

    return {
      score,
      perspective: side,
      theme: options.theme?.name || options.themeId || "balanced",
      weights,
      factors: raw,
      weightedFactors: weighted,
      summary: score >= 40 ? "favorece a posição" : score <= -40 ? "desfavorável" : "equilibrada",
      mobility: legalMoves.length,
      legalMoves,
    };
  }

  CA.engine = CA.engine || {};
  CA.engine.evaluatePosition = evaluatePosition;
})(window);
