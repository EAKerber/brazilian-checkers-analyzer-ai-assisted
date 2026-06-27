(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE, PIECES, STARTING_ROWS, SIDES } = CA.constants;
  function createEmptyBoard(){ return Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(PIECES.EMPTY)); }
  function createInitialBoard(){ const b = createEmptyBoard(); for(const row of STARTING_ROWS.BLACK) for(let x=0;x<BOARD_SIZE;x++) if((row+x)%2===1) b[row][x]=PIECES.BLACK_MAN; for(const row of STARTING_ROWS.WHITE) for(let x=0;x<BOARD_SIZE;x++) if((row+x)%2===1) b[row][x]=PIECES.WHITE_MAN; return b; }
  function cloneBoard(board){ return board.map(r=>r.slice()); }
  function isInsideBoard(x,y){ return x>=0&&x<BOARD_SIZE&&y>=0&&y<BOARD_SIZE; }
  function isDarkSquare(x,y){ return (x+y)%2===1; }
  function getPiece(board,x,y){ return isInsideBoard(x,y) ? board[y][x] : null; }
  function setPiece(board,x,y,piece){ if(!isInsideBoard(x,y)) throw new RangeError(`Square out of bounds: (${x}, ${y})`); board[y][x]=piece; return board; }
  function movePiece(board,from,to){ const piece=getPiece(board,from[0],from[1]); if(piece==null) throw new RangeError("Cannot move from out of bounds square"); setPiece(board,from[0],from[1],PIECES.EMPTY); setPiece(board,to[0],to[1],piece); return board; }
  function countPieces(board){ const c={whiteMen:0,whiteKings:0,blackMen:0,blackKings:0}; for(let y=0;y<BOARD_SIZE;y++) for(let x=0;x<BOARD_SIZE;x++){ switch(board[y][x]){ case PIECES.WHITE_MAN:c.whiteMen++;break; case PIECES.WHITE_KING:c.whiteKings++;break; case PIECES.BLACK_MAN:c.blackMen++;break; case PIECES.BLACK_KING:c.blackKings++;break; } } return c; }
  function countSidePieces(board, side){ const c=countPieces(board); return side===SIDES.WHITE ? c.whiteMen+c.whiteKings : c.blackMen+c.blackKings; }
  function getAllPieces(board){ const pieces=[]; for(let y=0;y<BOARD_SIZE;y++) for(let x=0;x<BOARD_SIZE;x++) if(board[y][x]!==PIECES.EMPTY) pieces.push({x,y,piece:board[y][x]}); return pieces; }
  function boardHash(board){ return board.map(r=>r.join(",")).join("|"); }
  function boardToString(board){ return board.map(r=>r.map(c=>String(c).padStart(2," ")).join(" ")).join("\n"); }
  CA.board = { createEmptyBoard, createInitialBoard, cloneBoard, isInsideBoard, isDarkSquare, getPiece, setPiece, movePiece, countPieces, countSidePieces, getAllPieces, boardHash, boardToString };
})(window);
