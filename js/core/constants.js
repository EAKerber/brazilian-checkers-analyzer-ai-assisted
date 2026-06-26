/**
 * Core constants for Checkers Analyzer.
 * Source of truth for board dimensions, piece encodings and sides.
 */

export const BOARD_SIZE = 8;

export const SIDES = Object.freeze({
  WHITE: "white",
  BLACK: "black",
});

export const PIECES = Object.freeze({
  EMPTY: 0,
  WHITE_MAN: 1,
  WHITE_KING: 2,
  BLACK_MAN: -1,
  BLACK_KING: -2,
});

export const PIECE_VALUES = Object.freeze({
  [PIECES.EMPTY]: 0,
  [PIECES.WHITE_MAN]: 100,
  [PIECES.WHITE_KING]: 175,
  [PIECES.BLACK_MAN]: -100,
  [PIECES.BLACK_KING]: -175,
});

export const GAME_STATUS = Object.freeze({
  PLAYING: "playing",
  PAUSED: "paused",
  FINISHED: "finished",
});

export const MOVE_KIND = Object.freeze({
  QUIET: "quiet",
  CAPTURE: "capture",
  MULTI_CAPTURE: "multi_capture",
  PROMOTION: "promotion",
});

export const DEFAULT_MODES = Object.freeze({
  humanSide: "either",
  aiPaused: false,
});

export const STARTING_ROWS = Object.freeze({
  BLACK: [0, 1, 2],
  WHITE: [5, 6, 7],
});

export const DIAGONAL_VECTORS = Object.freeze([
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
]);

export const WHITE_FORWARD_VECTORS = Object.freeze([
  [-1, -1],
  [1, -1],
]);

export const BLACK_FORWARD_VECTORS = Object.freeze([
  [-1, 1],
  [1, 1],
]);

export const PROMOTION_ROWS = Object.freeze({
  [SIDES.WHITE]: 0,
  [SIDES.BLACK]: BOARD_SIZE - 1,
});
