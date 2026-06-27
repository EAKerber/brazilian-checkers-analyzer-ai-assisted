(function (global) {
  const CA = global.CheckersAnalyzer = global.CheckersAnalyzer || {};
  const { PIECES } = CA.constants;
  function createCaptureSample() {
    return [
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,PIECES.BLACK_MAN,0,0,0,0],
      [0,0,PIECES.WHITE_MAN,0,0,0,0,0],
      [0,0,0,0,PIECES.BLACK_MAN,0,0,0],
      [0,0,0,0,0,PIECES.WHITE_MAN,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
    ];
  }
  function createPromotionSample() {
    return [
      [0,0,0,0,0,0,0,0],
      [PIECES.WHITE_MAN,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
    ];
  }
  function createKingCaptureSample() {
    return [
      [0,0,0,0,0,0,0,PIECES.BLACK_MAN],
      [0,0,0,0,0,0,PIECES.WHITE_KING,0],
      [0,0,0,0,0,0,0,0],
      [0,0,PIECES.BLACK_MAN,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,PIECES.WHITE_MAN,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
    ];
  }
  function createMultiCaptureSample() {
    return [
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,PIECES.WHITE_MAN,0,0,0,0,0],
      [0,0,0,PIECES.BLACK_MAN,0,0,0,0],
      [0,0,0,0,PIECES.BLACK_MAN,0,0,0],
      [0,0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0,0],
    ];
  }
  CA.samples = { createCaptureSample, createPromotionSample, createKingCaptureSample, createMultiCaptureSample };
})(window);
