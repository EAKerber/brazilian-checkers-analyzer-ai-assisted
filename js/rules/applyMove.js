(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { clearSelection, pushHistory, setGameOver, switchTurn } = CA.state;
  const { applyMoveToBoard } = CA.moveGenerator;
  const { findMatchingLegalMove } = CA.legality;
  const { getGameOutcome } = CA.victoryRules;

  function applyMoveToState(state, candidateMove, options = {}) {
    const legalMove = findMatchingLegalMove(state.board, state.turn, candidateMove, options);
    if (!legalMove) throw new Error("Illegal move.");

    pushHistory(state);
    state.board = applyMoveToBoard(state.board, legalMove);
    clearSelection(state);
    switchTurn(state);

    state.analysis.lastEvaluation = null;
    state.analysis.principalVariation = [];
    state.status = "playing";

    const outcome = getGameOutcome(state.board, state.turn, options);
    if (outcome.status === "finished") {
      setGameOver(state, { winner: outcome.winner, draw: outcome.draw });
    } else {
      state.gameOver = false;
      state.winner = null;
      state.draw = false;
    }

    return legalMove;
  }

  CA.applyMove = { applyMoveToState };
})(window);
