(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE, PIECES, SIDES, MOVE_KIND, WHITE_FORWARD_VECTORS, BLACK_FORWARD_VECTORS, DIAGONAL_VECTORS } = CA.constants;
  const { isInsideBoard, cloneBoard } = CA.board;
  const { createMove } = CA.move;
  const { getCaptureSequencesForSide, filterMaximumCaptures } = CA.captureRules;
  const { annotateMovePromotion, getPieceSide, isKingPiece } = CA.promotionRules;

  function forwardVectorsForSide(side) {
    return side === SIDES.WHITE ? WHITE_FORWARD_VECTORS : BLACK_FORWARD_VECTORS;
  }

  function isFriendlyPiece(piece, side) {
    return getPieceSide(piece) === side;
  }

  function buildQuietMove(from, to, piece) {
    return annotateMovePromotion(createMove({
      from,
      to,
      captures: [],
      path: [from, to],
      kind: MOVE_KIND.QUIET,
      meta: { piece, isKing: isKingPiece(piece), captureCount: 0 },
    }), piece);
  }

  function getQuietMovesForPiece(board, x, y) {
    const piece = board[y][x];
    const side = getPieceSide(piece);
    if (!side || piece === PIECES.EMPTY) return [];

    const moves = [];
    const directions = isKingPiece(piece) ? DIAGONAL_VECTORS : forwardVectorsForSide(side);

    for (const [dx, dy] of directions) {
      if (isKingPiece(piece)) {
        let nx = x + dx;
        let ny = y + dy;
        while (isInsideBoard(nx, ny) && board[ny][nx] === PIECES.EMPTY) {
          moves.push(buildQuietMove([x, y], [nx, ny], piece));
          nx += dx;
          ny += dy;
        }
      } else {
        const nx = x + dx;
        const ny = y + dy;
        if (isInsideBoard(nx, ny) && board[ny][nx] === PIECES.EMPTY) {
          moves.push(buildQuietMove([x, y], [nx, ny], piece));
        }
      }
    }

    return moves;
  }

  function getMovesForPiece(board, x, y, options = {}) {
    const piece = board[y] && board[y][x];
    if (piece == null || piece === PIECES.EMPTY) return [];
    const side = getPieceSide(piece);
    if (!side) return [];

    const captureSequences = getCaptureSequencesForSide(board, side, options.forcedFrom ? options.forcedFrom : [x, y]).filter(
      (move) => move.from[0] === x && move.from[1] === y
    );

    if (captureSequences.length > 0) return captureSequences;
    if (options.captureOnly) return [];
    return getQuietMovesForPiece(board, x, y);
  }

  function generateLegalMoves(board, side, options = {}) {
    const forcedFrom = options.forcedFrom ?? null;
    const captureOnly = Boolean(options.captureOnly);
    const captureMoves = [];

    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const piece = board[y][x];
        if (!isFriendlyPiece(piece, side)) continue;
        if (forcedFrom && (forcedFrom[0] !== x || forcedFrom[1] !== y)) continue;
        captureMoves.push.apply(captureMoves, getCaptureSequencesForSide(board, side, [x, y]));
      }
    }

    if (captureMoves.length > 0) {
      const filtered = filterMaximumCaptures(captureMoves);
      if (forcedFrom) return filtered.filter((move) => move.from[0] === forcedFrom[0] && move.from[1] === forcedFrom[1]);
      return filtered;
    }

    if (captureOnly) return [];

    const quietMoves = [];
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const piece = board[y][x];
        if (!isFriendlyPiece(piece, side)) continue;
        if (forcedFrom && (forcedFrom[0] !== x || forcedFrom[1] !== y)) continue;
        quietMoves.push.apply(quietMoves, getQuietMovesForPiece(board, x, y));
      }
    }
    return quietMoves;
  }

  function generateMovesForSquare(board, side, from, options = {}) {
    return generateLegalMoves(board, side, { ...options, forcedFrom: from });
  }

  function applyMoveToBoard(board, move, { removeCaptured = true, promote = true } = {}) {
    const next = cloneBoard(board);
    const piece = next[move.from[1]][move.from[0]];
    next[move.from[1]][move.from[0]] = PIECES.EMPTY;
    next[move.to[1]][move.to[0]] = piece;

    if (removeCaptured && Array.isArray(move.captures)) {
      for (const [cx, cy] of move.captures) next[cy][cx] = PIECES.EMPTY;
    }

    if (promote && move.promotion) {
      next[move.to[1]][move.to[0]] = piece > 0 ? PIECES.WHITE_KING : PIECES.BLACK_KING;
    }

    return next;
  }

  CA.moveGenerator = { getQuietMovesForPiece, getMovesForPiece, generateLegalMoves, generateMovesForSquare, applyMoveToBoard };
})(window);
