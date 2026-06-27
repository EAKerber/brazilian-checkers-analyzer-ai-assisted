(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { createInitialBoard, cloneBoard } = CA.board;
  const { GAME_STATUS, DEFAULT_MODES, SIDES } = CA.constants;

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
      moveHistory: Array.isArray(state.moveHistory) ? state.moveHistory.map(cloneMoveLite) : [],
      lastMove: cloneMoveLite(state.lastMove),
      lastMoveSide: state.lastMoveSide || null,
      lastMoveAnalysis: state.lastMoveAnalysis ? {
        ...state.lastMoveAnalysis,
        bestMove: cloneMoveLite(state.lastMoveAnalysis.bestMove),
        evaluation: state.lastMoveAnalysis.evaluation ? {
          ...state.lastMoveAnalysis.evaluation,
          factors: { ...(state.lastMoveAnalysis.evaluation.factors || {}) },
        } : null,
      } : null,
      mode: { ...state.mode },
      analysis: {
        ...state.analysis,
        principalVariation: Array.isArray(state.analysis?.principalVariation) ? state.analysis.principalVariation.map((mv) => cloneMoveLite(mv)) : [],
      },
    };
  }

  function createInitialState(overrides = {}) {
    return {
      board: createInitialBoard(),
      turn: SIDES.WHITE,
      history: [],
      future: [],
      moveHistory: [],
      selected: null,
      pendingCapture: null,
      lastMove: null,
      lastMoveSide: null,
      lastMoveAnalysis: null,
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
        topMoves: [],
        bottomMoves: [],
        lastMoveReport: null,
        opening: null,
        theme: null,
        arrowAnnotations: [],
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
    state.moveHistory = Array.isArray(previous.moveHistory) ? previous.moveHistory.map(cloneMoveLite) : [];
    state.lastMove = cloneMoveLite(previous.lastMove);
    state.lastMoveSide = previous.lastMoveSide || null;
    state.lastMoveAnalysis = previous.lastMoveAnalysis ? {
      ...previous.lastMoveAnalysis,
      bestMove: cloneMoveLite(previous.lastMoveAnalysis.bestMove),
      evaluation: previous.lastMoveAnalysis.evaluation ? {
        ...previous.lastMoveAnalysis.evaluation,
        factors: { ...(previous.lastMoveAnalysis.evaluation.factors || {}) },
      } : null,
    } : null;
    state.mode = { ...previous.mode };
    state.analysis = {
      ...previous.analysis,
      principalVariation: Array.isArray(previous.analysis?.principalVariation) ? previous.analysis.principalVariation.map((mv) => cloneMoveLite(mv)) : [],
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
