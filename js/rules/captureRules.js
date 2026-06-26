/**
 * Capture generation for Brazilian checkers (8x8).
 * Kings are flying kings; men capture one step diagonally in any direction.
 */

import { DIAGONAL_VECTORS, PIECES, SIDES } from "../core/constants.js";
import { cloneBoard, isInsideBoard, setPiece } from "../core/board.js";
import { createMove } from "../core/move.js";
import { getPieceSide, isKingPiece, isManPiece } from "./promotionRules.js";

function coordKey(x, y) {
  return `${x},${y}`;
}

function hasCapturedAt(capturedSet, x, y) {
  return capturedSet.has(coordKey(x, y));
}

function isActiveEnemy(boardPiece, side, capturedSet, x, y) {
  if (boardPiece === PIECES.EMPTY) return false;
  if (hasCapturedAt(capturedSet, x, y)) return false;
  return getPieceSide(boardPiece) !== null && getPieceSide(boardPiece) !== side;
}

function isBlockedSquare(boardPiece, capturedSet, x, y) {
  return boardPiece !== PIECES.EMPTY || hasCapturedAt(capturedSet, x, y);
}

function withMovedPiece(board, from, to, piece) {
  const next = cloneBoard(board);
  setPiece(next, from[0], from[1], PIECES.EMPTY);
  setPiece(next, to[0], to[1], piece);
  return next;
}

function buildMoveFromPath({ from, path, captures, piece }) {
  const to = path[path.length - 1];
  return createMove({
    from,
    to,
    captures,
    path,
    kind: captures.length > 1 ? "multi_capture" : captures.length === 1 ? "capture" : "quiet",
    meta: {
      piece,
      isKing: isKingPiece(piece),
      captureCount: captures.length,
    },
  });
}

function recurseCaptures(board, x, y, piece, capturedSet, path, captures, results) {
  const side = getPieceSide(piece);
  const isKing = isKingPiece(piece);
  let foundAnyCapture = false;

  for (const [dx, dy] of DIAGONAL_VECTORS) {
    if (isKing) {
      let scanX = x + dx;
      let scanY = y + dy;
      let foundEnemy = null;

      while (isInsideBoard(scanX, scanY)) {
        const cell = board[scanY][scanX];

        if (!foundEnemy) {
          if (cell === PIECES.EMPTY && !hasCapturedAt(capturedSet, scanX, scanY)) {
            scanX += dx;
            scanY += dy;
            continue;
          }

          if (isActiveEnemy(cell, side, capturedSet, scanX, scanY)) {
            foundEnemy = { x: scanX, y: scanY };
            scanX += dx;
            scanY += dy;
            continue;
          }

          break;
        }

        if (isBlockedSquare(cell, capturedSet, scanX, scanY)) {
          break;
        }

        foundAnyCapture = true;
        const nextPath = [...path, [scanX, scanY]];
        const nextCaptures = [...captures, [foundEnemy.x, foundEnemy.y]];
        const nextCapturedSet = new Set(capturedSet);
        nextCapturedSet.add(coordKey(foundEnemy.x, foundEnemy.y));
        const nextBoard = withMovedPiece(board, [x, y], [scanX, scanY], piece);

        recurseCaptures(
          nextBoard,
          scanX,
          scanY,
          piece,
          nextCapturedSet,
          nextPath,
          nextCaptures,
          results
        );

        scanX += dx;
        scanY += dy;
      }
      continue;
    }

    // Men capture one square over an adjacent enemy, landing one square further.
    const midX = x + dx;
    const midY = y + dy;
    const landX = x + dx * 2;
    const landY = y + dy * 2;

    if (!isInsideBoard(midX, midY) || !isInsideBoard(landX, landY)) continue;
    if (hasCapturedAt(capturedSet, midX, midY)) continue;

    const middlePiece = board[midY][midX];
    const landingPiece = board[landY][landX];

    if (isActiveEnemy(middlePiece, side, capturedSet, midX, midY) && landingPiece === PIECES.EMPTY) {
      foundAnyCapture = true;
      const nextPath = [...path, [landX, landY]];
      const nextCaptures = [...captures, [midX, midY]];
      const nextCapturedSet = new Set(capturedSet);
      nextCapturedSet.add(coordKey(midX, midY));
      const nextBoard = withMovedPiece(board, [x, y], [landX, landY], piece);

      recurseCaptures(
        nextBoard,
        landX,
        landY,
        piece,
        nextCapturedSet,
        nextPath,
        nextCaptures,
        results
      );
    }
  }

  if (!foundAnyCapture && captures.length > 0) {
    results.push(
      buildMoveFromPath({
        from: path[0],
        path,
        captures,
        piece,
      })
    );
  }
}

export function generateCaptureSequences(board, x, y) {
  const piece = board[y]?.[x];
  if (piece == null || piece === PIECES.EMPTY) return [];

  const results = [];
  recurseCaptures(board, x, y, piece, new Set(), [[x, y]], [], results);
  return results;
}

export function getCaptureSequencesForSide(board, side, forcedFrom = null) {
  const sequences = [];

  for (let y = 0; y < board.length; y += 1) {
    for (let x = 0; x < board[y].length; x += 1) {
      const piece = board[y][x];
      if (piece === PIECES.EMPTY) continue;
      if (getPieceSide(piece) !== side) continue;
      if (forcedFrom && (forcedFrom[0] !== x || forcedFrom[1] !== y)) continue;

      sequences.push(...generateCaptureSequences(board, x, y));
    }
  }

  return sequences;
}

export function hasAnyCapture(board, side) {
  return getCaptureSequencesForSide(board, side).length > 0;
}

export function maxCaptureLength(moves) {
  return moves.reduce((max, move) => Math.max(max, move.captures.length), 0);
}

export function filterMaximumCaptures(moves) {
  if (!moves.length) return [];
  const max = maxCaptureLength(moves);
  return moves.filter((move) => move.captures.length === max);
}
