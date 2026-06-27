
(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { boardHash } = CA.board;

  function createTranspositionTable(maxEntries = 4000) {
    const map = new Map();

    function pruneIfNeeded() {
      while (map.size > maxEntries) {
        const firstKey = map.keys().next().value;
        if (firstKey === undefined) break;
        map.delete(firstKey);
      }
    }

    return {
      get(key) {
        return map.get(key);
      },
      set(key, value) {
        map.set(key, value);
        pruneIfNeeded();
        return value;
      },
      has(key) {
        return map.has(key);
      },
      clear() {
        map.clear();
      },
      size() {
        return map.size;
      },
      key(board, side, depth) {
        return `${boardHash(board)}|${side}|${depth}`;
      }
    };
  }

  CA.engine = CA.engine || {};
  CA.engine.createTranspositionTable = createTranspositionTable;
})(window);
