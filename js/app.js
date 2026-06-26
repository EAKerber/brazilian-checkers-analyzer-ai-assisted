/**
 * Application bootstrap.
 * For now this is only a thin coordinator around the core and rules modules.
 */

import { createInitialState } from "./core/state.js";
import { createInitialBoard, boardToString } from "./core/board.js";
import { generateLegalMoves } from "./rules/moveGenerator.js";
import { getGameOutcome } from "./rules/victoryRules.js";

export function initApp() {
  const state = createInitialState();
  const initialMoves = generateLegalMoves(state.board, state.turn);
  const outcome = getGameOutcome(state.board, state.turn);

  return {
    state,
    diagnostics: {
      boardPreview: boardToString(createInitialBoard()),
      initialLegalMoves: initialMoves.length,
      outcome,
    },
  };
}

export function renderBootstrap(container = document?.body) {
  if (typeof document === "undefined" || !container) return null;

  const app = initApp();
  const pre = document.createElement("pre");
  pre.id = "app";
  pre.textContent = JSON.stringify(app.diagnostics, null, 2);
  container.appendChild(pre);
  return app;
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const host = document.getElementById("app-root") ?? document.body;
    renderBootstrap(host);
  });
}

export default initApp;
