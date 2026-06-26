/**
 * Lightweight notation helpers for future analysis and UI layers.
 */

import { BOARD_SIZE } from "./constants.js";
import { isCaptureMove } from "./move.js";

export function coordToNotation([x, y]) {
  const file = String.fromCharCode(97 + x);
  const rank = BOARD_SIZE - y;
  return `${file}${rank}`;
}

export function moveToNotation(move) {
  if (!move) return "";
  const separator = isCaptureMove(move) ? "x" : "-";
  const path = Array.isArray(move.path) && move.path.length > 1 ? move.path : [move.from, move.to];
  return path.map(coordToNotation).join(separator);
}

export function boardToNotation(board) {
  return board
    .map((row, y) => row.map((cell, x) => (cell ? coordToNotation([x, y]) : "..")).join(" "))
    .join("\n");
}
