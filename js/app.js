/**
 * Application bootstrap.
 * Connects core, rules and UI into a small playable loop.
 */

import { createInitialState, resetState, undo, pauseAnalysis, resumeAnalysis } from "./core/state.js";
import { createInitialBoard } from "./core/board.js";
import { generateLegalMoves, generateMovesForSquare } from "./rules/moveGenerator.js";
import { applyMoveToState } from "./rules/applyMove.js";
import { renderBoard } from "./ui/boardView.js";
import { renderPanel } from "./ui/panelView.js";
import { bindUI } from "./ui/events.js";

function isOwnPiece(piece, turn) {
  return turn === "white" ? piece > 0 : piece < 0;
}

function createApp() {
  const state = createInitialState();
  const boardEl = document.getElementById("board");
  const panelEl = document.getElementById("panel");
  const statusEl = document.getElementById("status");
  const newGameEl = document.getElementById("newGame");
  const undoEl = document.getElementById("undo");
  const pauseEl = document.getElementById("pauseAI");

  let selectedMoves = [];

  function recomputeSelectedMoves() {
    selectedMoves = state.selected
      ? generateMovesForSquare(state.board, state.turn, state.selected)
      : [];
  }

  function render() {
    recomputeSelectedMoves();
    renderBoard(boardEl, state, selectedMoves, handleSquareClick);
    renderPanel(panelEl, state, selectedMoves);

    if (statusEl) {
      statusEl.textContent = state.gameOver
        ? (state.draw ? "Empate." : `Vencedor: ${state.winner}`)
        : `Turno atual: ${state.turn}`;
    }
  }

  function handleSquareClick(x, y) {
    if (state.gameOver) return;

    const piece = state.board[y][x];
    const selected = state.selected;

    if (selected) {
      const move = selectedMoves.find((candidate) => candidate.to[0] === x && candidate.to[1] === y);
      if (move) {
        applyMoveToState(state, move);
        render();
        return;
      }
    }

    if (piece && isOwnPiece(piece, state.turn)) {
      state.selected = [x, y];
      render();
      return;
    }

    state.selected = null;
    render();
  }

  function handleNewGame() {
    resetState(state);
    render();
  }

  function handleUndo() {
    undo(state);
    render();
  }

  function handleTogglePause() {
    if (state.mode.aiPaused) {
      resumeAnalysis(state);
    } else {
      pauseAnalysis(state);
    }
    render();
  }

  bindUI({
    boardEl,
    newGameEl,
    undoEl,
    pauseEl,
    onCellClick: handleSquareClick,
    onNewGame: handleNewGame,
    onUndo: handleUndo,
    onTogglePause: handleTogglePause,
  });

  render();

  return { state, render };
}

function bootstrap() {
  const doc = typeof document !== "undefined" ? document : null;
  if (!doc) return null;

  const host = doc.getElementById("app-root");
  if (!host) return null;

  return createApp();
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", bootstrap);
}

export default bootstrap;
