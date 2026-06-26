/**
 * Application bootstrap.
 * For now this is only a thin coordinator around the core modules.
 * Later iterations should connect rules, engine, analysis and UI here.
 */

import { createInitialState } from "./core/state.js";
import { createInitialBoard, boardToString } from "./core/board.js";

export function initApp() {
  const state = createInitialState();
  return {
    state,
    diagnostics: {
      boardPreview: boardToString(createInitialBoard()),
    },
  };
}

export default initApp;
