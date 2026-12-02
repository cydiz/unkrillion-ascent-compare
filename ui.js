'use strict';
const form = document.querySelector('form');
const summary = document.querySelector('#summary');
const save = document.querySelector('#save');
let current;
form.addEventListener('input', () => {
  current = undefined;
  summary.textContent = '';
  save.disabled = true;
});
form.addEventListener('submit', e => {
  e.preventDefault();
  try {
    current = compare(document.querySelector('#a').value, document.querySelector('#b').value);
    const r = current;
    summary.textContent = [r.result, 'A: ' + r.totalA + ' points, ' + r.depthA + ' m below surface',
      'B: ' + r.totalB + ' points, ' + r.depthB + ' m below surface', 'A minus B: ' + r.delta + ' points'].join(' · ');
    save.disabled = false;
  } catch (error) {
    current = undefined;
    summary.textContent = error.message;
    save.disabled = true;
  }
});
save.addEventListener('click', () => {
  if (!current) return;
  const csv = ['round,A_points,B_points,A_minus_B', ...current.rounds.map(row => row.join(','))].join('\r\n') + '\r\n';
  const url = URL.createObjectURL(new Blob([csv], {type:'text/csv'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'daily-ascent-comparison.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
