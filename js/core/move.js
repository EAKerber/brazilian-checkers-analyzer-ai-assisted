(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { MOVE_KIND } = CA.constants;

  function createMove({
    from,
    to,
    captures = [],
    path = [from, to],
    promotion = false,
    kind = MOVE_KIND.QUIET,
    turnBefore = null,
    turnAfter = null,
    meta = {},
  } = {}) {
    if (!Array.isArray(from) || from.length !== 2) throw new TypeError("createMove requires a valid 'from' coordinate [x, y].");
    if (!Array.isArray(to) || to.length !== 2) throw new TypeError("createMove requires a valid 'to' coordinate [x, y].");

    return {
      from: [...from],
      to: [...to],
      captures: captures.map((sq) => [...sq]),
      path: path.map((sq) => [...sq]),
      promotion: Boolean(promotion),
      kind,
      turnBefore,
      turnAfter,
      meta: { ...meta },
    };
  }

  function cloneMove(move) { return createMove(move); }
  function isCaptureMove(move) { return Array.isArray(move?.captures) && move.captures.length > 0; }
  function isMultiCaptureMove(move) { return isCaptureMove(move) && move.captures.length > 1; }
  function coordToString([x, y]) { return `${x},${y}`; }
  function moveToString(move) {
    if (!move) return "";
    const separator = isCaptureMove(move) ? "x" : "-";
    return `${coordToString(move.from)}${separator}${coordToString(move.to)}`;
  }
  function moveKey(move) {
    if (!move) return "";
    const normalized = {
      from: move.from?.map(Number),
      to: move.to?.map(Number),
      captures: Array.isArray(move.captures) ? move.captures.map((sq) => sq.map(Number)) : [],
      path: Array.isArray(move.path) ? move.path.map((sq) => sq.map(Number)) : [],
      promotion: Boolean(move.promotion),
      kind: move.kind ?? null,
    };
    return JSON.stringify(normalized);
  }
  function sameMove(a, b) { return moveKey(a) === moveKey(b); }
  function serializeMove(move) { return JSON.stringify(move); }
  function deserializeMove(serializedMove) { const parsed = typeof serializedMove === "string" ? JSON.parse(serializedMove) : serializedMove; return cloneMove(parsed); }

  CA.move = { createMove, cloneMove, isCaptureMove, isMultiCaptureMove, coordToString, moveToString, moveKey, sameMove, serializeMove, deserializeMove };
})(window);
