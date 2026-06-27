(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE, PIECES, SIDES, MOVE_KIND, WHITE_FORWARD_VECTORS, BLACK_FORWARD_VECTORS, DIAGONAL_VECTORS } = CA.constants;
  const { isInsideBoard, cloneBoard } = CA.board;
  const { createMove } = CA.move;
  const { getCaptureSequencesForSide, filterMaximumCaptures } = CA.captureRules;
  const { annotateMovePromotion, getPieceSide, isKingPiece } = CA.promotionRules;

  function forwardVectorsForSide(side){ return side === SIDES.WHITE ? WHITE_FORWARD_VECTORS : BLACK_FORWARD_VECTORS; }
  function isFriendlyPiece(piece, side){ return getPieceSide(piece) === side; }
  function buildQuietMove(from, to, piece){ return annotateMovePromotion(createMove({ from, to, captures:[], path:[from,to], kind: MOVE_KIND.QUIET, meta:{ piece, isKing:isKingPiece(piece), captureCount:0 } }), piece); }
  function getQuietMovesForPiece(board, x, y){
    const piece=board[y][x], side=getPieceSide(piece); if(!side || piece===PIECES.EMPTY) return [];
    const moves=[], dirs = isKingPiece(piece) ? DIAGONAL_VECTORS : forwardVectorsForSide(side);
    for(const [dx,dy] of dirs){
      if(isKingPiece(piece)){
        let nx=x+dx, ny=y+dy;
        while(isInsideBoard(nx,ny) && board[ny][nx]===PIECES.EMPTY){ moves.push(buildQuietMove([x,y],[nx,ny],piece)); nx+=dx; ny+=dy; }
      } else {
        const nx=x+dx, ny=y+dy;
        if(isInsideBoard(nx,ny) && board[ny][nx]===PIECES.EMPTY) moves.push(buildQuietMove([x,y],[nx,ny],piece));
      }
    }
    return moves;
  }
  function generateLegalMoves(board, side, options={}){
    const forcedFrom = options.forcedFrom ?? null;
    const captureMoves = [];
    for(let y=0;y<BOARD_SIZE;y++) for(let x=0;x<BOARD_SIZE;x++){
      const piece=board[y][x];
      if(!isFriendlyPiece(piece,side)) continue;
      if(forcedFrom && (forcedFrom[0]!==x || forcedFrom[1]!==y)) continue;
      captureMoves.push(...getCaptureSequencesForSide(board, side, [x,y]));
    }
    if(captureMoves.length){ const filtered = filterMaximumCaptures(captureMoves); return forcedFrom ? filtered.filter(m=>m.from[0]===forcedFrom[0] && m.from[1]===forcedFrom[1]) : filtered; }
    if(options.captureOnly) return [];
    const quietMoves=[];
    for(let y=0;y<BOARD_SIZE;y++) for(let x=0;x<BOARD_SIZE;x++){
      const piece=board[y][x];
      if(!isFriendlyPiece(piece,side)) continue;
      if(forcedFrom && (forcedFrom[0]!==x || forcedFrom[1]!==y)) continue;
      quietMoves.push(...getQuietMovesForPiece(board,x,y));
    }
    return quietMoves;
  }
  function generateMovesForSquare(board, side, from, options={}){ return generateLegalMoves(board, side, { ...options, forcedFrom: from }); }
  function applyMoveToBoard(board, move, { removeCaptured=true, promote=true } = {}){
    const next=cloneBoard(board);
    const piece=next[move.from[1]][move.from[0]];
    next[move.from[1]][move.from[0]]=PIECES.EMPTY;
    next[move.to[1]][move.to[0]]=piece;
    if(removeCaptured) for(const [cx,cy] of move.captures || []) next[cy][cx]=PIECES.EMPTY;
    if(promote && move.promotion) next[move.to[1]][move.to[0]] = piece > 0 ? PIECES.WHITE_KING : PIECES.BLACK_KING;
    return next;
  }
  CA.moveGenerator = { getQuietMovesForPiece, generateLegalMoves, generateMovesForSquare, applyMoveToBoard };
})(window);
