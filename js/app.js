(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { createInitialState, resetState, undo, pauseAnalysis, resumeAnalysis } = CA.state;
  const { generateMovesForSquare } = CA.moveGenerator;
  const { applyMoveToState } = CA.applyMove;
  const { renderBoard, renderPanel, bindUI } = CA.ui;

  function isOwnPiece(piece, turn) {
    return turn === "white" ? piece > 0 : piece < 0;
  }

  function createApp() {
    const state = createInitialState();
    const boardEl = document.getElementById("board");
    const panelEl = document.getElementById("panel");
    const statusEl = document.getElementById("status");
    const newGameEl = document.getElementById("newGame");
    const undoEl = document.getElementById("undo");
    const pauseEl = document.getElementById("pauseAI");

    let selectedMoves = [];

    function computeAnalysis() {
      if (!CA.engine || !CA.engine.evaluatePosition || !CA.engine.findBestMove) return;

      const opening = CA.data && CA.data.detectOpening ? CA.data.detectOpening(state.moveHistory || []) : null;
      const theme = CA.data && CA.data.recommendThemeByOpening ? CA.data.recommendThemeByOpening(opening) : null;
      state.analysis.opening = opening;
      state.analysis.theme = theme;

      const evalOptions = { theme, themeId: theme?.id || "balanced" };
      const evalResult = CA.engine.evaluatePosition(state.board, state.turn, evalOptions);
      const searchResult = CA.engine.findBestMove(state.board, state.turn, state.analysis.depth || 2, evalOptions);

      state.analysis.lastEvaluation = evalResult;
      state.analysis.bestMove = searchResult.bestMove;
      state.analysis.bestScore = searchResult.score;
      state.analysis.depth = searchResult.depth;
      state.analysis.principalVariation = searchResult.line || [];
      state.analysis.topMoves = searchResult.topMoves || [];
      state.analysis.bottomMoves = searchResult.bottomMoves || [];
      state.analysis.transpositionSize = searchResult.transpositionSize ?? null;
      state.analysis.positionExplanation = CA.analysis.explainEvaluation(evalResult);
      state.analysis.variationSummary = CA.analysis.summarizePrincipalVariation(searchResult.line || []);
      state.analysis.alternativeSummary = CA.analysis.summarizeAlternatives(searchResult.topMoves || [], searchResult.bottomMoves || []);
      state.analysis.heatmap = CA.analysis.buildThreatHeatmap(state.board, state.turn, evalOptions);

      const pvArrows = CA.analysis.buildArrowAnnotations(searchResult.line || [], { limit: 3 });
      const topArrows = CA.analysis.buildCandidateArrowAnnotations(searchResult.topMoves || [], { limit: 3, role: "top" });
      const bottomArrows = CA.analysis.buildCandidateArrowAnnotations(searchResult.bottomMoves || [], { limit: 3, role: "bottom" });
      state.analysis.arrowAnnotations = [].concat(pvArrows, topArrows, bottomArrows);
      state.analysis.heatmapSummary = CA.analysis.summarizeHeatmap(state.analysis.heatmap || []);

      if (state.lastMove && state.lastMoveAnalysis && CA.engine.alphaBeta) {
        const rootSide = state.lastMoveSide;
        const searchDepth = Math.max(0, (state.lastMoveAnalysis.depth ?? state.analysis.depth ?? 2) - 1);
        const candidate = CA.engine.alphaBeta(
          state.board,
          state.turn,
          searchDepth,
          -Infinity,
          Infinity,
          rootSide,
          { transpositionTable: CA.engine.createTranspositionTable(1500), theme, themeId: theme?.id || "balanced" }
        );

        state.analysis.lastMoveReport = CA.analysis.buildMoveReport({
          playedMove: state.lastMove,
          playedScore: candidate.score,
          bestMove: state.lastMoveAnalysis.bestMove,
          bestScore: state.lastMoveAnalysis.bestScore,
          depth: state.lastMoveAnalysis.depth,
          evaluation: state.lastMoveAnalysis.evaluation,
        });
      } else {
        state.analysis.lastMoveReport = null;
      }
    }

    function recomputeSelectedMoves() {
      selectedMoves = state.selected ? generateMovesForSquare(state.board, state.turn, state.selected) : [];
    }

    function render() {
      computeAnalysis();
      recomputeSelectedMoves();
      renderBoard(boardEl, state, selectedMoves, handleSquareClick);
      renderPanel(panelEl, state, selectedMoves);
      if (statusEl) {
        statusEl.textContent = state.gameOver ? (state.draw ? "Empate." : `Vencedor: ${state.winner}`) : `Turno atual: ${state.turn}`;
      }
    }

    function handleSquareClick(x, y) {
      if (state.gameOver) return;
      const piece = state.board[y][x];

      if (state.selected) {
        const move = selectedMoves.find((candidate) => candidate.to[0] === x && candidate.to[1] === y);
        if (move) {
          applyMoveToState(state, move);
          render();
          return;
        }
      }

      if (piece && isOwnPiece(piece, state.turn)) {
        state.selected = [x, y];
        render();
        return;
      }

      state.selected = null;
      render();
    }

    function handleNewGame() {
      resetState(state);
      render();
    }

    function handleUndo() {
      undo(state);
      render();
    }

    function handleTogglePause() {
      state.mode.aiPaused ? resumeAnalysis(state) : pauseAnalysis(state);
      render();
    }

    bindUI({
      boardEl,
      newGameEl,
      undoEl,
      pauseEl,
      onCellClick: handleSquareClick,
      onNewGame: handleNewGame,
      onUndo: handleUndo,
      onTogglePause: handleTogglePause,
    });

    return { state, render };
  }

  function bootstrap() {
    if (typeof document === "undefined") return null;
    const app=createApp();
    const c=new CA.services.GameController(app); c.start(); return c;
  }

  global.CheckersAnalyzerApp = { createApp, bootstrap };
  document.addEventListener("DOMContentLoaded", bootstrap);
})(window);
