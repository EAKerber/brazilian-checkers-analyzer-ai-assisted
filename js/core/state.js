(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { createInitialBoard, cloneBoard } = CA.board;
  const { GAME_STATUS, DEFAULT_MODES, SIDES } = CA.constants;

  function createStateSnapshot(state) {
    return {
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
        principalVariation: Array.isArray(state.analysis?.principalVariation) ? state.analysis.principalVariation.map((mv) => ({ ...mv })) : [],
      },
    };
  }

  function createInitialState(overrides = {}) {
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

  function cloneState(state) {
    return {
      ...createStateSnapshot(state),
      history: state.history.map((snapshot) => ({ ...snapshot, board: cloneBoard(snapshot.board) })),
      future: state.future.map((snapshot) => ({ ...snapshot, board: cloneBoard(snapshot.board) })),
    };
  }

  function pushHistory(state) {
    state.history.push(createStateSnapshot(state));
    state.future.length = 0;
    return state;
  }

  function undo(state) {
    const previous = state.history.pop();
    if (!previous) return state;

    state.future.push(createStateSnapshot(state));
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
      principalVariation: Array.isArray(previous.analysis?.principalVariation) ? previous.analysis.principalVariation.map((mv) => ({ ...mv })) : [],
    };
    return state;
  }

  function switchTurn(state) {
    state.turn = state.turn === SIDES.WHITE ? SIDES.BLACK : SIDES.WHITE;
    return state;
  }

  function setGameOver(state, { winner = null, draw = false } = {}) {
    state.gameOver = true;
    state.status = GAME_STATUS.FINISHED;
    state.winner = winner;
    state.draw = Boolean(draw);
    return state;
  }

  function pauseAnalysis(state) {
    state.mode.aiPaused = true;
    state.status = GAME_STATUS.PAUSED;
    return state;
  }

  function resumeAnalysis(state) {
    state.mode.aiPaused = false;
    state.status = GAME_STATUS.PLAYING;
    return state;
  }

  function resetState(state) {
    const fresh = createInitialState();
    Object.assign(state, fresh);
    return state;
  }

  function clearSelection(state) {
    state.selected = null;
    state.pendingCapture = null;
    return state;
  }

  CA.state = { createStateSnapshot, createInitialState, cloneState, pushHistory, undo, switchTurn, setGameOver, pauseAnalysis, resumeAnalysis, resetState, clearSelection };
})(window);
