
export function validateDescendingOrder(scores) {
  for (let i = 0; i < scores.length - 1; i++) {
    if (scores[i] < scores[i + 1]) {
      return false;
    }
  }
  return true;
}

export function cleanScores(rawScores) {
  return rawScores
    .map(s => parseInt(s))
    .filter(n => !isNaN(n));
}
