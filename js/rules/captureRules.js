(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { DIAGONAL_VECTORS, PIECES } = CA.constants;
  const { cloneBoard, isInsideBoard, setPiece } = CA.board;
  const { createMove } = CA.move;
  const { getPieceSide, isKingPiece, annotateMovePromotion } = CA.promotionRules;

  function coordKey(x, y) { return `${x},${y}`; }
  function hasCapturedAt(capturedSet, x, y) { return capturedSet.has(coordKey(x, y)); }

  function withMovedPiece(board, from, to, piece) {
    const next = cloneBoard(board);
    setPiece(next, from[0], from[1], PIECES.EMPTY);
    setPiece(next, to[0], to[1], piece);
    return next;
  }

  function buildMoveFromPath({ from, path, captures, piece }) {
    const to = path[path.length - 1];
    return annotateMovePromotion(createMove({
      from,
      to,
      captures,
      path,
      kind: captures.length > 1 ? "multi_capture" : "capture",
      meta: {
        piece,
        isKing: isKingPiece(piece),
        captureCount: captures.length,
      },
    }), piece);
  }

  function recurseCaptures(board, x, y, piece, capturedSet, path, captures, results) {
    const side = getPieceSide(piece);
    const king = isKingPiece(piece);
    let foundAnyCapture = false;

    for (const [dx, dy] of DIAGONAL_VECTORS) {
      if (king) {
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
            if (cell !== PIECES.EMPTY && getPieceSide(cell) !== side && !hasCapturedAt(capturedSet, scanX, scanY)) {
              foundEnemy = { x: scanX, y: scanY };
              scanX += dx;
              scanY += dy;
              continue;
            }
            break;
          }

          if (cell !== PIECES.EMPTY || hasCapturedAt(capturedSet, scanX, scanY)) break;

          foundAnyCapture = true;
          const nextPath = path.concat([[scanX, scanY]]);
          const nextCaptures = captures.concat([[foundEnemy.x, foundEnemy.y]]);
          const nextCapturedSet = new Set(capturedSet);
          nextCapturedSet.add(coordKey(foundEnemy.x, foundEnemy.y));
          const nextBoard = withMovedPiece(board, [x, y], [scanX, scanY], piece);
          nextBoard[foundEnemy.y][foundEnemy.x] = PIECES.EMPTY;

          recurseCaptures(nextBoard, scanX, scanY, piece, nextCapturedSet, nextPath, nextCaptures, results);

          scanX += dx;
          scanY += dy;
        }
      } else {
        const midX = x + dx;
        const midY = y + dy;
        const landX = x + dx * 2;
        const landY = y + dy * 2;

        if (!isInsideBoard(midX, midY) || !isInsideBoard(landX, landY)) continue;
        if (hasCapturedAt(capturedSet, midX, midY)) continue;

        const middlePiece = board[midY][midX];
        const landingPiece = board[landY][landX];

        if (middlePiece !== PIECES.EMPTY && getPieceSide(middlePiece) !== side && landingPiece === PIECES.EMPTY) {
          foundAnyCapture = true;
          const nextPath = path.concat([[landX, landY]]);
          const nextCaptures = captures.concat([[midX, midY]]);
          const nextCapturedSet = new Set(capturedSet);
          nextCapturedSet.add(coordKey(midX, midY));
          const nextBoard = withMovedPiece(board, [x, y], [landX, landY], piece);
          nextBoard[midY][midX] = PIECES.EMPTY;

          recurseCaptures(nextBoard, landX, landY, piece, nextCapturedSet, nextPath, nextCaptures, results);
        }
      }
    }

    if (!foundAnyCapture && captures.length > 0) {
      results.push(buildMoveFromPath({ from: path[0], path, captures, piece }));
    }
  }

  function generateCaptureSequences(board, x, y) {
    const piece = board[y] && board[y][x];
    if (piece == null || piece === PIECES.EMPTY) return [];
    const results = [];
    recurseCaptures(board, x, y, piece, new Set(), [[x, y]], [], results);
    return results;
  }

  function getCaptureSequencesForSide(board, side, forcedFrom = null) {
    const sequences = [];
    for (let y = 0; y < board.length; y += 1) {
      for (let x = 0; x < board[y].length; x += 1) {
        const piece = board[y][x];
        if (piece === PIECES.EMPTY) continue;
        if (getPieceSide(piece) !== side) continue;
        if (forcedFrom && (forcedFrom[0] !== x || forcedFrom[1] !== y)) continue;
        sequences.push.apply(sequences, generateCaptureSequences(board, x, y));
      }
    }
    return sequences;
  }

  function hasAnyCapture(board, side) {
    return getCaptureSequencesForSide(board, side).length > 0;
  }

  function maxCaptureLength(moves) {
    return moves.reduce((max, move) => Math.max(max, move.captures.length), 0);
  }

  function filterMaximumCaptures(moves) {
    if (!moves.length) return [];
    const max = maxCaptureLength(moves);
    return moves.filter((move) => move.captures.length === max);
  }

  CA.captureRules = { generateCaptureSequences, getCaptureSequencesForSide, hasAnyCapture, maxCaptureLength, filterMaximumCaptures };
})(window);
