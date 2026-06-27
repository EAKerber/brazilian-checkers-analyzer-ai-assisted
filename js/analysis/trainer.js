(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { moveToNotation } = CA.notation;

  function buildMoveReport({
    playedMove = null,
    playedScore = null,
    bestMove = null,
    bestScore = null,
    depth = null,
    evaluation = null,
  } = {}) {
    if (!playedMove || !bestMove || !Number.isFinite(playedScore) || !Number.isFinite(bestScore)) {
      return null;
    }

    const deltaToBest = bestScore - playedScore;
    const quality = CA.analysis.classifyMoveQuality(deltaToBest);

    const report = {
      depth,
      quality,
      deltaToBest,
      playedMoveNotation: moveToNotation(playedMove),
      bestMoveNotation: moveToNotation(bestMove),
      playedCaptureCount: playedMove.captures?.length || 0,
      playedPromotion: Boolean(playedMove.promotion),
      bestCaptureCount: bestMove.captures?.length || 0,
      bestPromotion: Boolean(bestMove.promotion),
      evaluationScore: evaluation?.score ?? null,
      factors: evaluation?.factors || {},
    };

    report.headline = `Seu lance foi ${quality.label}`;
    const reasons = [];

    if (report.playedCaptureCount > 0) reasons.push(`capturou ${report.playedCaptureCount} peça(s)`);
    if (report.playedPromotion) reasons.push("chegou a uma promoção");
    if (report.bestMoveNotation !== report.playedMoveNotation) reasons.push(`a engine preferia ${report.bestMoveNotation}`);

    if (deltaToBest <= 15) reasons.push("a diferença para o melhor lance é mínima");
    else if (deltaToBest <= 45) reasons.push("o custo estratégico ainda é pequeno");
    else if (deltaToBest <= 100) reasons.push("há uma perda perceptível de valor");
    else reasons.push("a posição piorou bastante em relação ao melhor lance");

    report.reasons = reasons;
    return report;
  }

  CA.analysis = CA.analysis || {};
  CA.analysis.buildMoveReport = buildMoveReport;
})(window);
