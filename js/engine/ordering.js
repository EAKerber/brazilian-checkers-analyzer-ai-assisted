(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  function moveScore(move) {
    let score = 0;
    score += (move.captures?.length || 0) * 1000;
    if (move.promotion) score += 500;
    score += Math.max(0, 10 - (Math.abs(move.to[0] - 3.5) + Math.abs(move.to[1] - 3.5))) * 5;
    if (move.kind === "multi_capture") score += 250;
    if (move.meta?.isKing) score += 40;
    if (move.meta?.captureCount) score += move.meta.captureCount * 60;
    return score;
  }
  function orderMoves(board, side, moves, evaluator) {
    return [...moves].sort((a, b) => moveScore(b) - moveScore(a));
  }
  CA.engine = CA.engine || {};
  CA.engine.orderMoves = orderMoves;
})(window);
