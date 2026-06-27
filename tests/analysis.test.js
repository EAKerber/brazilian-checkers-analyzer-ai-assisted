(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function testExplainEvaluation() {
    const result = CA.analysis.explainEvaluation({
      score: 30,
      summary: "equilibrada",
      mobility: 4,
      factors: { material: 10, mobility: 5, center: 0, promotionThreat: 15, safety: 0 },
    });

    if (!result || !Array.isArray(result.factors)) throw new Error("explainEvaluation should return structured data");
  }

  function testClassifyQuality() {
    const q = CA.analysis.classifyMoveQuality(20);
    if (!q || q.label !== "Boa") throw new Error("quality classifier should label moderate deltas as Boa");
  }

  function testOpeningDetection() {
    const opening = CA.data.detectOpening([]);
    if (!opening || typeof opening.name !== "string") throw new Error("opening detection should return structured data");
  }

  function testThemeLibrary() {
    const theme = CA.data.getTheme("positional");
    if (!theme || theme.id !== "positional") throw new Error("theme library should return the requested theme");
  }

  function testHeatmap() {
    const heatmap = CA.analysis.buildThreatHeatmap(CA.board.createInitialBoard(), CA.constants.SIDES.WHITE, { themeId: "balanced" });
    if (!Array.isArray(heatmap)) throw new Error("heatmap should be an array");
  }

  function runAnalysisTests() {
    testExplainEvaluation();
    testClassifyQuality();
    testOpeningDetection();
    testThemeLibrary();
    testHeatmap();
    return true;
  }

  CA.tests = CA.tests || {};
  CA.tests.runAnalysisTests = runAnalysisTests;
  if (typeof window !== "undefined") window.runAnalysisTests = runAnalysisTests;
})(window);
