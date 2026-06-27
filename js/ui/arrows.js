(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};

  function squareCenter(x, y, boardRect, boardSize = 8) {
    const cell = boardRect.width / boardSize;
    return {
      x: (x + 0.5) * cell,
      y: (y + 0.5) * cell,
    };
  }

  function renderArrows(boardEl, arrows = []) {
    const overlay = boardEl?.querySelector(".arrow-layer");
    if (!overlay) return;
    overlay.innerHTML = "";

    if (!arrows || !arrows.length) return;

    const boardRect = boardEl.querySelector(".board-grid")?.getBoundingClientRect();
    if (!boardRect || !boardRect.width) return;

    arrows.forEach((arrow, index) => {
      const from = squareCenter(arrow.from[0], arrow.from[1], boardRect);
      const to = squareCenter(arrow.to[0], arrow.to[1], boardRect);
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const length = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx) * 180 / Math.PI;

      const line = document.createElement("div");
      line.className = `arrow-segment arrow-${arrow.type || "quiet"} arrow-role-${arrow.role || "pv"} arrow-rank-${arrow.rank || index + 1}`;
      line.style.left = `${from.x}px`;
      line.style.top = `${from.y}px`;
      line.style.width = `${length}px`;
      line.style.transform = `rotate(${angle}deg)`;
      line.dataset.id = arrow.id || `arrow-${index}`;

      const tip = document.createElement("span");
      tip.className = "arrow-tip";
      tip.textContent = "➜";
      line.appendChild(tip);

      overlay.appendChild(line);
    });
  }

  CA.ui = CA.ui || {};
  CA.ui.renderArrows = renderArrows;
})(window);
