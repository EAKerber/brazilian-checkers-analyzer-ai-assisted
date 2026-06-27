(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE, PIECES, PROMOTION_ROWS, SIDES, MOVE_KIND } = CA.constants;

  function getPieceSide(piece) {
    if (piece > 0) return SIDES.WHITE;
    if (piece < 0) return SIDES.BLACK;
    return null;
  }

  function isKingPiece(piece) {
    return Math.abs(piece) === PIECES.WHITE_KING;
  }

  function isManPiece(piece) {
    return piece === PIECES.WHITE_MAN || piece === PIECES.BLACK_MAN;
  }

  function shouldPromote(piece, toY) {
    const side = getPieceSide(piece);
    if (!side) return false;
    if (isKingPiece(piece)) return false;
    return toY === PROMOTION_ROWS[side];
  }

  function promotePiece(piece) {
    if (piece === PIECES.WHITE_MAN) return PIECES.WHITE_KING;
    if (piece === PIECES.BLACK_MAN) return PIECES.BLACK_KING;
    return piece;
  }

  function applyPromotion(board, move, piece) {
    if (!move) return board;
    if (!shouldPromote(piece, move.to[1])) return board;
    board[move.to[1]][move.to[0]] = promotePiece(piece);
    return board;
  }

  function annotateMovePromotion(move, piece) {
    const promotion = shouldPromote(piece, move.to[1]);
    if (!promotion) return move;
    return {
      ...move,
      promotion: true,
      kind: move.kind === MOVE_KIND.QUIET ? MOVE_KIND.PROMOTION : move.kind,
      meta: { ...(move.meta || {}), promotion: true, promotedTo: promotePiece(piece) },
    };
  }

  function promotionRowForSide(side) {
    return PROMOTION_ROWS[side] ?? null;
  }

  CA.promotionRules = { getPieceSide, isKingPiece, isManPiece, shouldPromote, promotePiece, applyPromotion, annotateMovePromotion, promotionRowForSide };
})(window);
