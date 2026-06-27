(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function normalizeDelta(delta) {
    return Math.max(0, Number.isFinite(delta) ? delta : 0);
  }

  function classifyMoveQuality(deltaToBest) {
    const delta = normalizeDelta(deltaToBest);

    if (delta <= 15) return { label: "Excelente", className: "quality-excellent", emoji: "★", description: "praticamente a melhor continuação" };
    if (delta <= 45) return { label: "Boa", className: "quality-good", emoji: "✓", description: "ainda dentro de uma faixa muito forte" };
    if (delta <= 100) return { label: "Imprecisão", className: "quality-inaccuracy", emoji: "!", description: "perdeu parte da vantagem da posição" };
    if (delta <= 200) return { label: "Erro", className: "quality-blunder", emoji: "×", description: "deu uma melhora significativa ao oponente" };
    return { label: "Erro Grave", className: "quality-catastrophe", emoji: "☠", description: "a posição piorou muito" };
  }

  function factorDirection(value) {
    if (value > 0) return "favorece as brancas";
    if (value < 0) return "favorece as pretas";
    return "neutro";
  }

  function factorLabel(key) {
    const labels = {
      material: "material",
      mobility: "mobilidade",
      center: "controle do centro",
      promotionThreat: "ameaça de promoção",
      safety: "segurança",
    };
    return labels[key] || key;
  }

  function factorSummary(factors = {}) {
    return Object.entries(factors).map(([key, value]) => ({
      key,
      label: factorLabel(key),
      value,
      direction: factorDirection(value),
    }));
  }

  CA.analysis = CA.analysis || {};
  CA.analysis.classifyMoveQuality = classifyMoveQuality;
  CA.analysis.factorSummary = factorSummary;
})(window);
