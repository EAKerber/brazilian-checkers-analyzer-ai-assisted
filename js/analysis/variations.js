(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { moveToNotation } = CA.notation;

  function summarizePrincipalVariation(line = []) {
    if (!line.length) {
      return {
        label: "Variante principal indisponível",
        notation: "—",
        moves: [],
      };
    }

    const moves = line.map((move, index) => ({
      index: index + 1,
      move,
      notation: moveToNotation(move),
      captures: move.captures?.length || 0,
      promotion: Boolean(move.promotion),
    }));

    return {
      label: "Variante principal",
      notation: moves.map((item) => item.notation).join(" → "),
      moves,
    };
  }

  function summarizeAlternatives(topMoves = [], bottomMoves = []) {
    return {
      top: topMoves.map((item) => ({
        notation: item.notation || moveToNotation(item.move || item),
        score: item.score,
        delta: item.deltaToBest,
      })),
      bottom: bottomMoves.map((item) => ({
        notation: item.notation || moveToNotation(item.move || item),
        score: item.score,
        delta: item.deltaToBest,
      })),
    };
  }

  CA.analysis = CA.analysis || {};
  CA.analysis.summarizePrincipalVariation = summarizePrincipalVariation;
  CA.analysis.summarizeAlternatives = summarizeAlternatives;
})(window);
