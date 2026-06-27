(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { SIDES, GAME_STATUS } = CA.constants;
  const { countSidePieces } = CA.board;
  const { generateLegalMoves } = CA.moveGenerator;

  function getOpponentSide(side) {
    return side === SIDES.WHITE ? SIDES.BLACK : SIDES.WHITE;
  }

  function hasLegalMove(board, side, options = {}) {
    return generateLegalMoves(board, side, options).length > 0;
  }

  function getWinner(board, sideToMove, options = {}) {
    const whitePieces = countSidePieces(board, SIDES.WHITE);
    const blackPieces = countSidePieces(board, SIDES.BLACK);

    if (whitePieces === 0 && blackPieces === 0) return null;
    if (whitePieces === 0) return SIDES.BLACK;
    if (blackPieces === 0) return SIDES.WHITE;

    const legalMoves = generateLegalMoves(board, sideToMove, options);
    if (legalMoves.length === 0) return getOpponentSide(sideToMove);

    return null;
  }

  function getGameOutcome(board, sideToMove, options = {}) {
    const winner = getWinner(board, sideToMove, options);
    if (winner) {
      return { status: GAME_STATUS.FINISHED, winner, draw: false, reason: "no_legal_moves_or_no_pieces" };
    }
    return { status: GAME_STATUS.PLAYING, winner: null, draw: false, reason: "ongoing" };
  }

  CA.victoryRules = { getOpponentSide, hasLegalMove, getWinner, getGameOutcome };
})(window);
