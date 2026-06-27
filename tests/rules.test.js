import assert from "node:assert/strict";
import { SIDES } from "../js/core/constants.js";
import { createInitialBoard } from "../js/core/board.js";
import { generateLegalMoves } from "../js/rules/moveGenerator.js";
import { findMatchingLegalMove, isLegalMove } from "../js/rules/legality.js";
import { applyMoveToState } from "../js/rules/applyMove.js";
import { createInitialState } from "../js/core/state.js";
import { moveToNotation } from "../js/core/notation.js";
import { createCaptureSample, createMultiCaptureSample, createPromotionSample } from "./samples.js";

function testInitialMoves() {
  const board = createInitialBoard();
  const whiteMoves = generateLegalMoves(board, SIDES.WHITE);
  assert.ok(whiteMoves.length > 0, "initial position should have legal moves");
}

function testMandatoryCapture() {
  const board = createCaptureSample();
  const whiteMoves = generateLegalMoves(board, SIDES.WHITE);
  assert.ok(whiteMoves.length > 0, "capture position should produce legal moves");
  assert.ok(whiteMoves.every((move) => move.captures.length > 0), "only captures should be returned when available");
}

function testMultiCapture() {
  const board = createMultiCaptureSample();
  const whiteMoves = generateLegalMoves(board, SIDES.WHITE);
  assert.ok(whiteMoves.some((move) => move.captures.length >= 2), "multi-capture should be detected");
}

function testPromotion() {
  const board = createPromotionSample();
  const whiteMoves = generateLegalMoves(board, SIDES.WHITE);
  assert.ok(whiteMoves.some((move) => move.promotion), "promotion should be detected when reaching back rank");
}

function testLegality() {
  const board = createInitialBoard();
  const candidate = {
    from: [0, 5],
    to: [1, 4],
    captures: [],
    path: [[0, 5], [1, 4]],
    promotion: false,
    kind: "quiet",
  };
  assert.ok(isLegalMove(board, SIDES.WHITE, candidate), "one opening move should be legal");
  assert.ok(findMatchingLegalMove(board, SIDES.WHITE, candidate), "candidate should match one legal move");
}

function testApplyMove() {
  const state = createInitialState();
  const move = findMatchingLegalMove(state.board, SIDES.WHITE, {
    from: [0, 5],
    to: [1, 4],
    captures: [],
    path: [[0, 5], [1, 4]],
    promotion: false,
    kind: "quiet",
  });

  assert.ok(move, "a valid opening move should exist");
  applyMoveToState(state, move);
  assert.equal(state.turn, SIDES.BLACK, "turn should switch after applying a move");
  assert.equal(state.history.length, 1, "history should store a snapshot");
  assert.equal(moveToNotation(move), "a3-b4");
}

export function runRulesTests() {
  testInitialMoves();
  testMandatoryCapture();
  testMultiCapture();
  testPromotion();
  testLegality();
  testApplyMove();
  return true;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runRulesTests();
  console.log("Rules tests passed.");
}
