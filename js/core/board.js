(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE, PIECES, STARTING_ROWS, SIDES } = CA.constants;

  function createEmptyBoard() {
    return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(PIECES.EMPTY));
  }

  function createInitialBoard() {
    const board = createEmptyBoard();

    for (const row of STARTING_ROWS.BLACK) {
      for (let col = 0; col < BOARD_SIZE; col += 1) {
        if ((row + col) % 2 === 1) board[row][col] = PIECES.BLACK_MAN;
      }
    }

    for (const row of STARTING_ROWS.WHITE) {
      for (let col = 0; col < BOARD_SIZE; col += 1) {
        if ((row + col) % 2 === 1) board[row][col] = PIECES.WHITE_MAN;
      }
    }

    return board;
  }

  function cloneBoard(board) {
    return board.map((row) => row.slice());
  }

  function isInsideBoard(x, y) {
    return x >= 0 && x < BOARD_SIZE && y >= 0 && y < BOARD_SIZE;
  }

  function isDarkSquare(x, y) {
    return (x + y) % 2 === 1;
  }

  function getPiece(board, x, y) {
    if (!isInsideBoard(x, y)) return null;
    return board[y][x];
  }

  function setPiece(board, x, y, piece) {
    if (!isInsideBoard(x, y)) throw new RangeError(`Square out of bounds: (${x}, ${y})`);
    board[y][x] = piece;
    return board;
  }

  function movePiece(board, from, to) {
    const [fromX, fromY] = from;
    const [toX, toY] = to;
    const piece = getPiece(board, fromX, fromY);
    if (piece == null) throw new RangeError(`Cannot move from out of bounds square: (${fromX}, ${fromY})`);
    setPiece(board, fromX, fromY, PIECES.EMPTY);
    setPiece(board, toX, toY, piece);
    return board;
  }

  function countPieces(board) {
    const counts = { whiteMen: 0, whiteKings: 0, blackMen: 0, blackKings: 0 };
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        switch (board[y][x]) {
          case PIECES.WHITE_MAN: counts.whiteMen += 1; break;
          case PIECES.WHITE_KING: counts.whiteKings += 1; break;
          case PIECES.BLACK_MAN: counts.blackMen += 1; break;
          case PIECES.BLACK_KING: counts.blackKings += 1; break;
          default: break;
        }
      }
    }
    return counts;
  }

  function countSidePieces(board, side) {
    const counts = countPieces(board);
    return side === SIDES.WHITE ? counts.whiteMen + counts.whiteKings : counts.blackMen + counts.blackKings;
  }

  function getAllPieces(board) {
    const pieces = [];
    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const piece = board[y][x];
        if (piece !== PIECES.EMPTY) pieces.push({ x, y, piece });
      }
    }
    return pieces;
  }

  function boardHash(board) {
    return board.map((row) => row.join(",")).join("|");
  }

  function boardToString(board) {
    return board.map((row) => row.map((cell) => String(cell).padStart(2, " ")).join(" ")).join("\n");
  }

  CA.board = {
    createEmptyBoard,
    createInitialBoard,
    cloneBoard,
    isInsideBoard,
    isDarkSquare,
    getPiece,
    setPiece,
    movePiece,
    countPieces,
    countSidePieces,
    getAllPieces,
    boardHash,
    boardToString,
  };
})(window);
