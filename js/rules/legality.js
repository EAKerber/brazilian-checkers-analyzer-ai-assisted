(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { moveKey, sameMove } = CA.move;
  const { generateLegalMoves } = CA.moveGenerator;

  function isLegalMove(board, side, candidateMove, options = {}) {
    return findMatchingLegalMove(board, side, candidateMove, options) !== null;
  }

  function findMatchingLegalMove(board, side, candidateMove, options = {}) {
    const legalMoves = generateLegalMoves(board, side, options);
    const candidateKey = moveKey(candidateMove);

    for (const legalMove of legalMoves) {
      if (moveKey(legalMove) === candidateKey || sameMove(legalMove, candidateMove)) return legalMove;
    }
    return null;
  }

  function assertLegalMove(board, side, candidateMove, options = {}) {
    const match = findMatchingLegalMove(board, side, candidateMove, options);
    if (!match) throw new Error("Illegal move.");
    return match;
  }

  CA.legality = { isLegalMove, findMatchingLegalMove, assertLegalMove };
})(window);
