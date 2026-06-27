
(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { SIDES } = CA.constants;
  const { applyMoveToBoard, generateLegalMoves } = CA.moveGenerator;
  const { orderMoves } = CA.engine;
  const { evaluatePosition } = CA.engine;

  function opposite(side) {
    return side === SIDES.WHITE ? SIDES.BLACK : SIDES.WHITE;
  }

  function alphaBeta(board, sideToMove, depth, alpha, beta, rootSide, options = {}) {
    const rootPerspective = rootSide || sideToMove;
    const table = options.transpositionTable || null;
    const ttKey = table ? table.key(board, sideToMove, depth) : null;

    if (table && table.has(ttKey)) {
      const cached = table.get(ttKey);
      if (cached && cached.depth >= depth) {
        return cached;
      }
    }

    if (depth <= 0) {
      const evalResult = evaluatePosition(board, rootPerspective, options);
      const result = { score: evalResult.score, line: [], leaf: evalResult, depth };
      if (table) table.set(ttKey, result);
      return result;
    }

    const moves = orderMoves(board, sideToMove, generateLegalMoves(board, sideToMove, options), evaluatePosition);
    if (moves.length === 0) {
      const evalResult = evaluatePosition(board, rootPerspective, options);
      const result = { score: evalResult.score - 9999, line: [], leaf: evalResult, terminal: true, depth };
      if (table) table.set(ttKey, result);
      return result;
    }

    const maximizing = sideToMove === rootPerspective;
    let bestScore = maximizing ? -Infinity : Infinity;
    let bestLine = [];
    let bestMove = null;

    for (const move of moves) {
      const nextBoard = applyMoveToBoard(board, move);
      const result = alphaBeta(nextBoard, opposite(sideToMove), depth - 1, alpha, beta, rootPerspective, options);
      const score = result.score;

      if (maximizing) {
        if (score > bestScore) {
          bestScore = score;
          bestLine = [move].concat(result.line || []);
          bestMove = move;
        }
        alpha = Math.max(alpha, bestScore);
        if (beta <= alpha) break;
      } else {
        if (score < bestScore) {
          bestScore = score;
          bestLine = [move].concat(result.line || []);
          bestMove = move;
        }
        beta = Math.min(beta, bestScore);
        if (beta <= alpha) break;
      }
    }

    const result = { score: bestScore, bestMove, line: bestLine, depth, nodes: moves.length };
    if (table) table.set(ttKey, result);
    return result;
  }

  CA.engine = CA.engine || {};
  CA.engine.alphaBeta = alphaBeta;
})(window);
