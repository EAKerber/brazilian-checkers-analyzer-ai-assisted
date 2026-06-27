(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { clearSelection, pushHistory, setGameOver, switchTurn } = CA.state;
  const { applyMoveToBoard } = CA.moveGenerator;
  const { findMatchingLegalMove } = CA.legality;
  const { getGameOutcome } = CA.victoryRules;
  function applyMoveToState(state, candidateMove, options={}){
    const legalMove = findMatchingLegalMove(state.board, state.turn, candidateMove, options);
    if(!legalMove) throw new Error("Illegal move.");
    const analysisSnapshot = {
      bestScore: state.analysis?.bestScore ?? null,
      bestMove: state.analysis?.bestMove ? { ...state.analysis.bestMove, from: [...state.analysis.bestMove.from], to: [...state.analysis.bestMove.to], captures: Array.isArray(state.analysis.bestMove.captures) ? state.analysis.bestMove.captures.map((sq) => [...sq]) : [], path: Array.isArray(state.analysis.bestMove.path) ? state.analysis.bestMove.path.map((sq) => [...sq]) : [], meta: { ...(state.analysis.bestMove.meta || {}) } } : null,
      depth: state.analysis?.depth ?? null,
      evaluation: state.analysis?.lastEvaluation ? { ...state.analysis.lastEvaluation, factors: { ...(state.analysis.lastEvaluation.factors || {}) } } : null,
    };

    pushHistory(state);
    state.board = applyMoveToBoard(state.board, legalMove);
    clearSelection(state);
    switchTurn(state);
    state.analysis.lastEvaluation = null;
    state.analysis.principalVariation = [];
    const outcome = getGameOutcome(state.board, state.turn, options);
    if(outcome.status === "finished") setGameOver(state, { winner: outcome.winner, draw: outcome.draw });
    else { state.gameOver=false; state.winner=null; state.draw=false; state.status="playing"; }
    return legalMove;
  }
  CA.applyMove = { applyMoveToState };
})(window);
