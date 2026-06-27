(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function explainEvaluation(evaluation) {
    if (!evaluation) {
      return {
        title: "Análise indisponível",
        summary: "Sem dados de avaliação.",
        factors: [],
      };
    }

    const factors = CA.analysis.factorSummary(evaluation.factors || {});
    const summary = evaluation.summary || "equilibrada";

    const narrative = factors.map((factor) => {
      const sign = factor.value > 0 ? "+" : factor.value < 0 ? "−" : "±";
      return `${sign} ${factor.label}: ${Math.abs(factor.value)} (${factor.direction})`;
    });

    return {
      title: "Leitura da posição",
      summary,
      score: evaluation.score,
      mobility: evaluation.mobility,
      factors,
      narrative,
    };
  }

  function explainMoveReport(report) {
    if (!report) {
      return {
        headline: "Nenhum lance recente",
        body: "Jogue uma posição para receber uma explicação.",
      };
    }

    const best = report.bestMoveNotation || "—";
    const played = report.playedMoveNotation || "—";
    const quality = report.quality?.label || "—";
    const delta = Number.isFinite(report.deltaToBest) ? report.deltaToBest : null;

    const reasons = [];
    if (report.playedCaptureCount > 0) reasons.push(`fez ${report.playedCaptureCount} captura(s)`);
    if (report.playedPromotion) reasons.push("criou promoção");
    if (report.bestMoveNotation && report.bestMoveNotation !== played) reasons.push(`havia uma alternativa melhor: ${best}`);
    if (delta !== null) reasons.push(`diferença para o melhor lance: ${delta}`);

    return {
      headline: `Lance classificado como ${quality}`,
      body: reasons.length ? reasons.join(" • ") : "Sem detalhes adicionais.",
    };
  }

  CA.analysis = CA.analysis || {};
  CA.analysis.explainEvaluation = explainEvaluation;
  CA.analysis.explainMoveReport = explainMoveReport;
})(window);
