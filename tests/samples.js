import { PIECES } from "../js/core/constants.js";

export function createCaptureSample() {
  return [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, PIECES.BLACK_MAN, 0, 0, 0, 0],
    [0, 0, PIECES.WHITE_MAN, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, PIECES.BLACK_MAN, 0, 0, 0],
    [0, 0, 0, 0, 0, PIECES.WHITE_MAN, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ];
}

export function createMultiCaptureSample() {
  return [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, PIECES.BLACK_MAN, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, PIECES.BLACK_MAN, 0, 0, 0, 0, 0],
    [0, PIECES.WHITE_MAN, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ];
}

export function createPromotionSample() {
  return [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, PIECES.WHITE_MAN, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ];
}

export function createKingSample() {
  return [
    [0, 0, 0, 0, 0, 0, 0, PIECES.BLACK_MAN],
    [0, 0, 0, 0, 0, 0, PIECES.WHITE_KING, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, PIECES.BLACK_MAN, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, PIECES.WHITE_MAN, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
  ];
}
