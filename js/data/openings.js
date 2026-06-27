(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  CA.data = CA.data || {};

  const openings = [
    {
      id: "central-exchange",
      name: "Abertura Central",
      description: "Sequência que prioriza o centro e ativa trocas cedo.",
      moves: ["b6-a5", "g3-h4", "a5-b4", "h4-g5"],
      styleHint: "positional",
    },
    {
      id: "edge-probe",
      name: "Pressão de Ala",
      description: "Linha que explora avanço lateral e ameaça de captura longa.",
      moves: ["c3-b4", "f6-g5", "b4-c5"],
      styleHint: "aggressive",
    },
    {
      id: "quiet-center",
      name: "Centro Silencioso",
      description: "Desenvolvimento estável com pouca exposição imediata.",
      moves: ["d2-e3", "e7-d6", "c1-b2"],
      styleHint: "defensive",
    },
    {
      id: "counter-setup",
      name: "Contrajogo",
      description: "Prepara resposta tática após a primeira troca.",
      moves: ["b6-a5", "c3-b4", "a5-c3"],
      styleHint: "tactical",
    },
    {
      id: "mirror-center",
      name: "Espelho Central",
      description: "Ambos os lados ocupam o centro sem ruptura imediata.",
      moves: ["d2-e3", "c7-d6", "e3-f4", "d6-e5"],
      styleHint: "positional",
    },
    {
      id: "slow-build",
      name: "Construção Lenta",
      description: "Linha de desenvolvimento paciente com menor risco.",
      moves: ["b2-a3", "g7-f6", "a3-b4"],
      styleHint: "balanced",
    },
    {
      id: "sharp-attack",
      name: "Ataque Curto",
      description: "Linha curta e tática que tenta criar iniciativa cedo.",
      moves: ["c3-d4", "f6-e5", "d4xf6"],
      styleHint: "aggressive",
    },
    {
      id: "trap-ready",
      name: "Preparação de Armação",
      description: "Estrutura voltada a armadilhas e respostas forçadas.",
      moves: ["e3-d4", "b6-c5", "d4xb6"],
      styleHint: "tactical",
    },
  ];

  function detectOpening(moveHistory = []) {
    const notationHistory = moveHistory.map((move) => CA.notation.moveToNotation(move));
    let best = null;
    let bestProgress = 0;

    for (const opening of openings) {
      const limit = Math.min(notationHistory.length, opening.moves.length);
      let matches = 0;
      for (let i = 0; i < limit; i += 1) {
        if (notationHistory[i] !== opening.moves[i]) break;
        matches += 1;
      }

      if (matches > bestProgress) {
        bestProgress = matches;
        best = opening;
      }
    }

    if (best && bestProgress > 0) {
      return {
        ...best,
        matchedMoves: bestProgress,
        progress: Math.min(1, bestProgress / best.moves.length),
        inProgress: bestProgress < best.moves.length,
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
      inProgress: false,
    };
  }

  function listOpenings() {
    return openings.map((opening) => ({ ...opening }));
  }

  function suggestOpenings(moveHistory = [], limit = 3) {
    const notationHistory = moveHistory.map((move) => CA.notation.moveToNotation(move));
    const scored = openings.map((opening) => {
      let matches = 0;
      for (let i = 0; i < Math.min(notationHistory.length, opening.moves.length); i += 1) {
        if (opening.moves[i] !== notationHistory[i]) break;
        matches += 1;
      }
      return {
        ...opening,
        matchedMoves: matches,
        progress: opening.moves.length ? matches / opening.moves.length : 0,
      };
    }).sort((a, b) => b.progress - a.progress || b.matchedMoves - a.matchedMoves);

    return scored.slice(0, limit).filter((opening) => opening.matchedMoves > 0);
  }

  CA.data.openings = openings;
  CA.data.detectOpening = detectOpening;
  CA.data.listOpenings = listOpenings;
  CA.data.suggestOpenings = suggestOpenings;
})(window);
