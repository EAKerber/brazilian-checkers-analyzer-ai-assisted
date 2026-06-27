/**
 * Promotion helpers for Brazilian checkers (8x8).
 * Promotion occurs at the end of the move, not mid-sequence.
 */

import { PROMOTION_ROWS, PIECES, SIDES, MOVE_KIND } from "../core/constants.js";

export function getPieceSide(piece) {
  if (piece > 0) return SIDES.WHITE;
  if (piece < 0) return SIDES.BLACK;
  return null;
}

export function isKingPiece(piece) {
  return Math.abs(piece) === PIECES.WHITE_KING;
}

export function isManPiece(piece) {
  return piece === PIECES.WHITE_MAN || piece === PIECES.BLACK_MAN;
}

export function shouldPromote(piece, toY) {
  const side = getPieceSide(piece);
  if (!side) return false;
  if (isKingPiece(piece)) return false;
  return toY === PROMOTION_ROWS[side];
}

export function promotePiece(piece) {
  if (piece === PIECES.WHITE_MAN) return PIECES.WHITE_KING;
  if (piece === PIECES.BLACK_MAN) return PIECES.BLACK_KING;
  return piece;
}

export function annotateMovePromotion(move, piece) {
  if (!move) return move;
  if (!shouldPromote(piece, move.to[1])) return move;

  return {
    ...move,
    promotion: true,
    kind: move.kind === MOVE_KIND.QUIET ? MOVE_KIND.PROMOTION : move.kind,
    meta: {
      ...(move.meta ?? {}),
      promotion: true,
      promotedTo: promotePiece(piece),
    },
  };
}

export function promotionRowForSide(side) {
  return PROMOTION_ROWS[side] ?? null;
}
