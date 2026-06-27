
(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { SIDES } = CA.constants;
  const { generateLegalMoves, applyMoveToBoard } = CA.moveGenerator;
  const { alphaBeta } = CA.engine;
  const { evaluatePosition } = CA.engine;
  const { orderMoves } = CA.engine;

  function findBestMove(board, side, depth = 2, options = {}) {
    const transpositionTable = options.transpositionTable || CA.engine.createTranspositionTable(6000);
    const analysis = alphaBeta(board, side, depth, -Infinity, Infinity, side, { ...options, transpositionTable });
    const orderedMoves = orderMoves(board, side, generateLegalMoves(board, side, options), evaluatePosition);

    const scored = orderedMoves.map((move) => {
      const next = applyMoveToBoard(board, move);
      const reply = alphaBeta(next, side === SIDES.WHITE ? SIDES.BLACK : SIDES.WHITE, Math.max(0, depth - 1), -Infinity, Infinity, side, { ...options, transpositionTable });
      return { move, score: reply.score, notation: CA.notation.moveToNotation(move) };
    }).sort((a, b) => b.score - a.score);

    return {
      bestMove: analysis.bestMove || orderedMoves[0] || null,
      score: analysis.score,
      depth,
      line: analysis.line || [],
      orderedMoves,
      topMoves: scored.slice(0, 3),
      bottomMoves: scored.slice(-3).reverse(),
      transpositionSize: transpositionTable.size(),
    };
  }

  CA.engine = CA.engine || {};
  CA.engine.findBestMove = findBestMove;
})(window);
