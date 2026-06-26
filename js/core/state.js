/**
 * State container for the game session.
 * Prefer immutable snapshots when possible to simplify undo/analysis.
 */

import { createInitialBoard, cloneBoard } from "./board.js";
import { GAME_STATUS, DEFAULT_MODES, SIDES } from "./constants.js";

export function createInitialState(overrides = {}) {
  return {
    board: createInitialBoard(),
    turn: SIDES.WHITE,
    history: [],
    future: [],
    selected: null,
    pendingCapture: null,
    gameOver: false,
    winner: null,
    draw: false,
    status: GAME_STATUS.PLAYING,
    mode: { ...DEFAULT_MODES },
    analysis: {
      enabled: true,
      depth: 4,
      lastEvaluation: null,
      principalVariation: [],
    },
    ...overrides,
  };
}

export function cloneState(state) {
  return {
    ...state,
    board: cloneBoard(state.board),
    history: state.history.map((snapshot) => cloneState(snapshot)),
    future: state.future.map((snapshot) => cloneState(snapshot)),
    selected: state.selected ? [...state.selected] : null,
    pendingCapture: state.pendingCapture ? [...state.pendingCapture] : null,
    mode: { ...state.mode },
    analysis: {
      ...state.analysis,
      principalVariation: state.analysis?.principalVariation
        ? state.analysis.principalVariation.map((mv) => ({ ...mv }))
        : [],
    },
  };
}

export function pushHistory(state) {
  state.history.push({
    board: cloneBoard(state.board),
    turn: state.turn,
    selected: state.selected ? [...state.selected] : null,
    pendingCapture: state.pendingCapture ? [...state.pendingCapture] : null,
    gameOver: state.gameOver,
    winner: state.winner,
    draw: state.draw,
    status: state.status,
    mode: { ...state.mode },
    analysis: {
      ...state.analysis,
      principalVariation: state.analysis?.principalVariation
        ? state.analysis.principalVariation.map((mv) => ({ ...mv }))
        : [],
    },
  });
  state.future.length = 0;
  return state;
}

export function undo(state) {
  const previous = state.history.pop();
  if (!previous) return state;

  state.future.push(cloneState(state));
  state.board = cloneBoard(previous.board);
  state.turn = previous.turn;
  state.selected = previous.selected ? [...previous.selected] : null;
  state.pendingCapture = previous.pendingCapture ? [...previous.pendingCapture] : null;
  state.gameOver = previous.gameOver;
  state.winner = previous.winner;
  state.draw = previous.draw;
  state.status = previous.status;
  state.mode = { ...previous.mode };
  state.analysis = {
    ...previous.analysis,
    principalVariation: previous.analysis?.principalVariation
      ? previous.analysis.principalVariation.map((mv) => ({ ...mv }))
      : [],
  };
  return state;
}

export function switchTurn(state) {
  state.turn = state.turn === SIDES.WHITE ? SIDES.BLACK : SIDES.WHITE;
  return state;
}

export function setGameOver(state, { winner = null, draw = false } = {}) {
  state.gameOver = true;
  state.status = GAME_STATUS.FINISHED;
  state.winner = winner;
  state.draw = Boolean(draw);
  return state;
}

export function pauseAnalysis(state) {
  state.mode.aiPaused = true;
  state.status = GAME_STATUS.PAUSED;
  return state;
}

export function resumeAnalysis(state) {
  state.mode.aiPaused = false;
  state.status = GAME_STATUS.PLAYING;
  return state;
}

export function resetState(state) {
  const fresh = createInitialState();
  Object.assign(state, fresh);
  return state;
}
