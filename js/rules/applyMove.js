/**
 * Application of legal moves to the game state.
 */

import { clearSelection, pushHistory, setGameOver, switchTurn } from "../core/state.js";
import { applyMoveToBoard } from "./moveGenerator.js";
import { findMatchingLegalMove } from "./legality.js";
import { getGameOutcome } from "./victoryRules.js";

export function applyMoveToState(state, candidateMove, options = {}) {
  const legalMove = findMatchingLegalMove(state.board, state.turn, candidateMove, options);
  if (!legalMove) {
    throw new Error("Illegal move.");
  }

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
