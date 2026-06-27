(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { BOARD_SIZE, PIECES, SIDES } = CA.constants;
  const { coordToNotation } = CA.notation;

  function pieceLabel(piece) {
    switch (piece) {
      case PIECES.WHITE_MAN: return "⛀";
      case PIECES.WHITE_KING: return "⛁";
      case PIECES.BLACK_MAN: return "⛂";
      case PIECES.BLACK_KING: return "⛃";
      default: return "";
    }
  }

  function pieceSide(piece) {
    if (piece > 0) return SIDES.WHITE;
    if (piece < 0) return SIDES.BLACK;
    return null;
  }

  function renderBoard(boardEl, state, selectedMoves, onSquareClick) {
    if (!boardEl) return;

    boardEl.innerHTML = "";
    boardEl.className = "board";

    const legalTargets = new Map();
    for (const move of selectedMoves) legalTargets.set(`${move.to[0]},${move.to[1]}`, move);

    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const cell = document.createElement("button");
        const dark = (x + y) % 2 === 1;
        const piece = state.board[y][x];
        const isSelected = Boolean(state.selected && state.selected[0] === x && state.selected[1] === y);
        const targetMove = legalTargets.get(`${x},${y}`);
        const isLegalTarget = Boolean(targetMove);

        cell.type = "button";
        cell.className = ["cell", dark ? "dark" : "light", isSelected ? "selected" : "", isLegalTarget ? "target" : "", piece ? `piece-${pieceSide(piece)}` : ""].filter(Boolean).join(" ");
        cell.dataset.x = String(x);
        cell.dataset.y = String(y);
        cell.setAttribute("aria-label", `${coordToNotation([x, y])}${piece ? ` ${pieceLabel(piece)}` : ""}`);

        if (piece) {
          const pieceEl = document.createElement("span");
          pieceEl.className = "piece";
          pieceEl.textContent = pieceLabel(piece);
          cell.appendChild(pieceEl);
        }

        if (isLegalTarget) {
          const dot = document.createElement("span");
          dot.className = "target-dot";
          dot.textContent = "•";
          cell.appendChild(dot);
        }

        cell.addEventListener("click", () => onSquareClick(x, y));
        boardEl.appendChild(cell);
      }
    }
  }

  CA.ui = CA.ui || {};
  CA.ui.renderBoard = renderBoard;
})(window);
