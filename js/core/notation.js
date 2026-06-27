(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE } = CA.constants;
  const { isCaptureMove } = CA.move;

  function coordToNotation([x, y]) {
    const file = String.fromCharCode(97 + x);
    const rank = BOARD_SIZE - y;
    return `${file}${rank}`;
  }

  function moveToNotation(move) {
    if (!move) return "";
    const separator = isCaptureMove(move) ? "x" : "-";
    const path = Array.isArray(move.path) && move.path.length > 1 ? move.path : [move.from, move.to];
    return path.map(coordToNotation).join(separator);
  }

  function boardToNotation(board) {
    return board.map((row, y) => row.map((cell, x) => (cell ? coordToNotation([x, y]) : "..")).join(" ")).join("\n");
  }

  CA.notation = { coordToNotation, moveToNotation, boardToNotation };
})(window);
