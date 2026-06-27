(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  CA.data = CA.data || {};

  const openings = [
    {
      id: "central-exchange",
      name: "Abertura Central",
      description: "Sequência que prioriza o centro e ativa trocas cedo.",
      moves: ["b6-a5", "g3-h4", "a5-b4", "h4-g5"],
      styleHint: "posicional",
    },
    {
      id: "edge-probe",
      name: "Pressão de Ala",
      description: "Linha que explora avanço lateral e ameaça de captura longa.",
      moves: ["c3-b4", "f6-g5", "b4-c5"],
      styleHint: "agressivo",
    },
    {
      id: "quiet-center",
      name: "Centro Silencioso",
      description: "Desenvolvimento estável com pouca exposição imediata.",
      moves: ["d2-e3", "e7-d6", "c1-b2"],
      styleHint: "defensivo",
    },
    {
      id: "counter-setup",
      name: "Contrajogo",
      description: "Prepara resposta tática após a primeira troca.",
      moves: ["b6-a5", "c3-b4", "a5-c3"],
      styleHint: "tático",
    },
  ];

  function detectOpening(moveHistory = []) {
    const notationHistory = moveHistory.map((move) => CA.notation.moveToNotation(move));
    let best = null;

    for (const opening of openings) {
      if (notationHistory.length < opening.moves.length) continue;
      const matches = opening.moves.every((notation, index) => notationHistory[index] === notation);
      if (matches) {
        if (!best || opening.moves.length > best.moves.length) best = opening;
      }
    }

    if (best) {
      return {
        ...best,
        matchedMoves: best.moves.length,
        progress: Math.min(1, notationHistory.length / best.moves.length),
      };
    }

    return {
      id: null,
      name: "Abertura não reconhecida",
      description: "Ainda não há um padrão de abertura suficiente para identificação.",
      moves: [],
      styleHint: "balanced",
      matchedMoves: 0,
      progress: 0,
    };
  }

  function listOpenings() {
    return openings.map((opening) => ({ ...opening }));
  }

  CA.data.openings = openings;
  CA.data.detectOpening = detectOpening;
  CA.data.listOpenings = listOpenings;
})(window);
