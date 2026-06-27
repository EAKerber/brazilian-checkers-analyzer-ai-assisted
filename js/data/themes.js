(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  CA.data = CA.data || {};

  const themes = [
    {
      id: "balanced",
      name: "Equilibrado",
      description: "Pontuação neutra, sem exagerar em material ou risco.",
      weights: { material: 100, mobility: 3, center: 6, promotionThreat: 20, safety: 2 },
    },
    {
      id: "aggressive",
      name: "Agressivo",
      description: "Valoriza captura, promoção e iniciativa.",
      weights: { material: 100, mobility: 2, center: 4, promotionThreat: 28, safety: 1 },
    },
    {
      id: "positional",
      name: "Posicional",
      description: "Prefere centro, mobilidade e estrutura estável.",
      weights: { material: 100, mobility: 5, center: 10, promotionThreat: 16, safety: 4 },
    },
    {
      id: "defensive",
      name: "Defensivo",
      description: "Reduz exposição e prioriza segurança da posição.",
      weights: { material: 100, mobility: 2, center: 4, promotionThreat: 12, safety: 8 },
    },
    {
      id: "tactical",
      name: "Tático",
      description: "Favorece motivos de cálculo curto e táticas de captura.",
      weights: { material: 100, mobility: 4, center: 4, promotionThreat: 24, safety: 2 },
    },
  ];

  function getTheme(id = "balanced") {
    return themes.find((theme) => theme.id === id) || themes[0];
  }

  function listThemes() {
    return themes.map((theme) => ({ ...theme, weights: { ...theme.weights } }));
  }

  function recommendThemeByOpening(opening) {
    const openingTheme = opening?.styleHint || "balanced";
    return getTheme(openingTheme);
  }

  CA.data.themes = themes;
  CA.data.getTheme = getTheme;
  CA.data.listThemes = listThemes;
  CA.data.recommendThemeByOpening = recommendThemeByOpening;
})(window);
