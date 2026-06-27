(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { clearSelection, pushHistory, setGameOver, switchTurn } = CA.state;
  const { applyMoveToBoard } = CA.moveGenerator;
  const { findMatchingLegalMove } = CA.legality;
  const { getGameOutcome } = CA.victoryRules;

  function cloneMoveLite(move) {
    if (!move) return null;
    return {
      ...move,
      from: move.from ? [...move.from] : move.from,
      to: move.to ? [...move.to] : move.to,
      captures: Array.isArray(move.captures) ? move.captures.map((sq) => [...sq]) : [],
      path: Array.isArray(move.path) ? move.path.map((sq) => [...sq]) : [],
      meta: { ...(move.meta || {}) },
    };
  }

  function applyMoveToState(state, candidateMove, options = {}) {
    const legalMove = findMatchingLegalMove(state.board, state.turn, candidateMove, options);
    if (!legalMove) throw new Error("Illegal move.");

    pushHistory(state);
    state.board = applyMoveToBoard(state.board, legalMove);
    state.moveHistory = Array.isArray(state.moveHistory) ? state.moveHistory : [];
    state.moveHistory.push(cloneMoveLite(legalMove));
    state.lastMove = cloneMoveLite(legalMove);
    state.lastMoveSide = state.turn;
    state.lastMoveAnalysis = state.analysis && state.analysis.bestMove ? {
      bestMove: cloneMoveLite(state.analysis.bestMove),
      bestScore: state.analysis.bestScore ?? null,
      depth: state.analysis.depth ?? null,
      evaluation: state.analysis.lastEvaluation ? {
        ...state.analysis.lastEvaluation,
        factors: { ...(state.analysis.lastEvaluation.factors || {}) },
      } : null,
    } : null;

    clearSelection(state);
    switchTurn(state);
    state.analysis.lastEvaluation = null;
    state.analysis.principalVariation = [];
    state.analysis.topMoves = [];
    state.analysis.bottomMoves = [];
    state.analysis.lastMoveReport = null;
    state.analysis.opening = null;
    state.analysis.arrowAnnotations = [];
    const outcome = getGameOutcome(state.board, state.turn, options);
    if (outcome.status === "finished") setGameOver(state, { winner: outcome.winner, draw: outcome.draw });
    else { state.gameOver = false; state.winner = null; state.draw = false; state.status = "playing"; }
    return legalMove;
  }
  CA.applyMove = { applyMoveToState };
})(window);
