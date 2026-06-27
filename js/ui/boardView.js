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

  function makeLabels() {
    const files = Array.from({ length: BOARD_SIZE }, (_, x) => `<div class="board-label">${String.fromCharCode(97 + x)}</div>`).join("");
    const ranks = Array.from({ length: BOARD_SIZE }, (_, y) => `<div class="board-label">${BOARD_SIZE - y}</div>`).join("");
    return { files, ranks };
  }

  function renderHeatmap(boardEl, heatmap = []) {
    const layer = boardEl.querySelector(".heatmap-layer");
    const grid = boardEl.querySelector(".board-grid");
    if (!layer || !grid) return;

    layer.innerHTML = "";
    if (!heatmap || !heatmap.length) return;

    const boardRect = grid.getBoundingClientRect();
    if (!boardRect.width) return;

    const cell = boardRect.width / BOARD_SIZE;

    heatmap.forEach((item, index) => {
      const el = document.createElement("div");
      el.className = `heatmap-cell heatmap-${item.kind || "soft"} heatmap-${item.level || "low"}`;
      el.style.left = `${item.x * cell}px`;
      el.style.top = `${item.y * cell}px`;
      el.style.width = `${cell}px`;
      el.style.height = `${cell}px`;
      el.style.opacity = String(Math.min(0.9, 0.15 + (item.value / 100) * 0.75));
      el.dataset.square = `${coordToNotation([item.x, item.y])}`;
      el.dataset.rank = String(index + 1);
      el.title = `${item.label}: ${item.value}`;
      layer.appendChild(el);
    });
  }

  function renderBoard(boardEl, state, selectedMoves, onSquareClick) {
    if (!boardEl) return;
    const { files, ranks } = makeLabels();

    boardEl.innerHTML = `
      <div class="board-frame">
        <div class="board-corner"></div>
        <div class="board-files">${files}</div>
        <div class="board-ranks">${ranks}</div>
        <div class="board-overlay">
          <div class="heatmap-layer"></div>
          <div class="arrow-layer"></div>
        </div>
        <div class="board-grid"></div>
      </div>
    `;

    const grid = boardEl.querySelector(".board-grid");
    const legalTargets = new Map();
    for (const move of selectedMoves) legalTargets.set(`${move.to[0]},${move.to[1]}`, move);
    const lastMove = state.lastMove || null;
    const lastFrom = lastMove ? `${lastMove.from[0]},${lastMove.from[1]}` : null;
    const lastTo = lastMove ? `${lastMove.to[0]},${lastMove.to[1]}` : null;

    for (let y = 0; y < BOARD_SIZE; y += 1) {
      for (let x = 0; x < BOARD_SIZE; x += 1) {
        const cell = document.createElement("button");
        const dark = (x + y) % 2 === 1;
        const piece = state.board[y][x];
        const isSelected = Boolean(state.selected && state.selected[0] === x && state.selected[1] === y);
        const isLegalTarget = legalTargets.has(`${x},${y}`);
        const isLastFrom = lastFrom === `${x},${y}`;
        const isLastTo = lastTo === `${x},${y}`;

        cell.type = "button";
        cell.className = [
          "cell",
          dark ? "dark" : "light",
          isSelected ? "selected" : "",
          isLegalTarget ? "target" : "",
          isLastFrom ? "last-from" : "",
          isLastTo ? "last-to" : "",
          piece ? `piece-${pieceSide(piece)}` : ""
        ].filter(Boolean).join(" ");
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
        grid.appendChild(cell);
      }
    }

    if (CA.ui.renderHeatmap) {
      CA.ui.renderHeatmap(boardEl, state.analysis?.heatmap || []);
    }
    if (CA.ui.renderArrows) {
      CA.ui.renderArrows(boardEl, state.analysis?.arrowAnnotations || []);
    }
  }

  CA.ui = CA.ui || {};
  CA.ui.renderHeatmap = renderHeatmap;
  CA.ui.renderBoard = renderBoard;
})(window);
