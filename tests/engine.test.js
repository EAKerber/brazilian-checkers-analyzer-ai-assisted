(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function testEvaluationExists() {
    const board = CA.board.createInitialBoard();
    const result = CA.engine.evaluatePosition(board, CA.constants.SIDES.WHITE, {});
    if (typeof result.score !== "number") throw new Error("evaluation must return a score");
    if (!result.factors) throw new Error("evaluation must return factors");
  }

  function testSearchExists() {
    const board = CA.board.createInitialBoard();
    const result = CA.engine.findBestMove(board, CA.constants.SIDES.WHITE, 1, {});
    if (!result.bestMove) throw new Error("search should return a best move");
    if (typeof result.score !== "number") throw new Error("search must return numeric score");
  }

  function testSearchOnCapture() {
    const board = CA.samples.createCaptureSample();
    const result = CA.engine.findBestMove(board, CA.constants.SIDES.WHITE, 1, {});
    if (!result.bestMove) throw new Error("search should choose a move in capture position");
  }

  function runEngineTests() {
    testEvaluationExists();
    testSearchExists();
    testSearchOnCapture();
    return true;
  }

  CA.tests = CA.tests || {};
  CA.tests.runEngineTests = runEngineTests;
  if (typeof window !== "undefined") window.runEngineTests = runEngineTests;
})(window);
