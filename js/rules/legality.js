/**
 * Legality helpers for validating user or engine moves.
 */

import { moveKey, sameMove } from "../core/move.js";
import { generateLegalMoves } from "./moveGenerator.js";

export function isLegalMove(board, side, candidateMove, options = {}) {
  return findMatchingLegalMove(board, side, candidateMove, options) !== null;
}

export function findMatchingLegalMove(board, side, candidateMove, options = {}) {
  const legalMoves = generateLegalMoves(board, side, options);
  const candidateKey = moveKey(candidateMove);

  for (const legalMove of legalMoves) {
    if (moveKey(legalMove) === candidateKey || sameMove(legalMove, candidateMove)) {
      return legalMove;
    }
  }

  return null;
}

export function assertLegalMove(board, side, candidateMove, options = {}) {
  const match = findMatchingLegalMove(board, side, candidateMove, options);
  if (!match) {
    throw new Error("Illegal move.");
  }
  return match;
}
