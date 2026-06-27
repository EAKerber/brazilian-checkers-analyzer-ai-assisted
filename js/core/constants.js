(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const BOARD_SIZE = 8;

  const SIDES = Object.freeze({
    WHITE: "white",
    BLACK: "black",
  });

  const PIECES = Object.freeze({
    EMPTY: 0,
    WHITE_MAN: 1,
    WHITE_KING: 2,
    BLACK_MAN: -1,
    BLACK_KING: -2,
  });

  const PIECE_VALUES = Object.freeze({
    [PIECES.EMPTY]: 0,
    [PIECES.WHITE_MAN]: 100,
    [PIECES.WHITE_KING]: 175,
    [PIECES.BLACK_MAN]: -100,
    [PIECES.BLACK_KING]: -175,
  });

  const GAME_STATUS = Object.freeze({
    PLAYING: "playing",
    PAUSED: "paused",
    FINISHED: "finished",
  });

  const MOVE_KIND = Object.freeze({
    QUIET: "quiet",
    CAPTURE: "capture",
    MULTI_CAPTURE: "multi_capture",
    PROMOTION: "promotion",
  });

  const DEFAULT_MODES = Object.freeze({
    humanSide: "either",
    aiPaused: false,
  });

  const STARTING_ROWS = Object.freeze({
    BLACK: [0, 1, 2],
    WHITE: [5, 6, 7],
  });

  const DIAGONAL_VECTORS = Object.freeze([
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]);

  const WHITE_FORWARD_VECTORS = Object.freeze([
    [-1, -1],
    [1, -1],
  ]);

  const BLACK_FORWARD_VECTORS = Object.freeze([
    [-1, 1],
    [1, 1],
  ]);

  const PROMOTION_ROWS = Object.freeze({
    white: 0,
    black: BOARD_SIZE - 1,
  });

  CA.constants = {
    BOARD_SIZE,
    SIDES,
    PIECES,
    PIECE_VALUES,
    GAME_STATUS,
    MOVE_KIND,
    DEFAULT_MODES,
    STARTING_ROWS,
    DIAGONAL_VECTORS,
    WHITE_FORWARD_VECTORS,
    BLACK_FORWARD_VECTORS,
    PROMOTION_ROWS,
  };
})(window);
