(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  function testInitialMoves() {
    const board = CA.board.createInitialBoard();
    const whiteMoves = CA.moveGenerator.generateLegalMoves(board, CA.constants.SIDES.WHITE);
    if (!(whiteMoves.length > 0)) throw new Error("initial position should have legal moves");
  }
  function testMandatoryCapture() {
    const board = CA.samples.createCaptureSample();
    const whiteMoves = CA.moveGenerator.generateLegalMoves(board, CA.constants.SIDES.WHITE);
    if (!(whiteMoves.length > 0)) throw new Error("capture position should produce legal moves");
    if (!whiteMoves.every((move) => move.captures.length > 0)) throw new Error("only captures should be returned when available");
  }
  function testPromotion() {
    const board = CA.samples.createPromotionSample();
    const whiteMoves = CA.moveGenerator.generateLegalMoves(board, CA.constants.SIDES.WHITE);
    if (!whiteMoves.some((move) => move.promotion)) throw new Error("promotion should be detected when reaching back rank");
  }
  function testLegality() {
    const board = CA.board.createInitialBoard();
    const candidate = { from:[1,5], to:[0,4], captures:[], path:[[1,5],[0,4]], promotion:false, kind:"quiet" };
    if (!CA.legality.isLegalMove(board, CA.constants.SIDES.WHITE, candidate)) throw new Error("one opening move should be legal");
    if (!CA.legality.findMatchingLegalMove(board, CA.constants.SIDES.WHITE, candidate)) throw new Error("candidate should match one legal move");
  }
  function testKingCapture() {
    const board = CA.samples.createKingCaptureSample();
    const whiteMoves = CA.moveGenerator.generateLegalMoves(board, CA.constants.SIDES.WHITE);
    if (!whiteMoves.some((move) => move.captures.length >= 1)) throw new Error("king capture should be generated");
  }
  function testMultiCapture() {
    const board = CA.samples.createMultiCaptureSample();
    const whiteMoves = CA.moveGenerator.generateLegalMoves(board, CA.constants.SIDES.WHITE);
    if (!whiteMoves.some((move) => move.captures.length >= 2)) throw new Error("multi capture should be generated");
  }
  function runRulesTests() {
    testInitialMoves();
    testMandatoryCapture();
    testPromotion();
    testLegality();
    testKingCapture();
    testMultiCapture();
    return true;
  }
  CA.tests = CA.tests || {};
  CA.tests.runRulesTests = runRulesTests;
  if (typeof window !== "undefined") window.runRulesTests = runRulesTests;
})(window);
