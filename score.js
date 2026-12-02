'use strict';
const allowed = [0, 10, 15, 30, 60, 85, 100];
function parseRun(line) {
  const tokens = line.trim().split(',');
  if (tokens.length !== 7 || tokens.some(t => !allowed.map(String).includes(t.trim()))) {
    throw new Error('Enter seven comma-separated round scores from 0, 10, 15, 30, 60, 85, 100.');
  }
  return tokens.map(Number);
}
function compare(first, second) {
  const a = parseRun(first), b = parseRun(second);
  const sum = values => values.reduce((total, value) => total + value, 0);
  const totalA = sum(a), totalB = sum(b), delta = totalA - totalB;
  return {totalA, totalB, delta, result: delta === 0 ? 'Tie' : delta > 0 ? 'A higher' : 'B higher',
    depthA: 7000 - 10 * totalA, depthB: 7000 - 10 * totalB,
    rounds: a.map((points, i) => [i + 1, points, b[i], points - b[i]])};
}
if (typeof module !== 'undefined') module.exports = {compare};
