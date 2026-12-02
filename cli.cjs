#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const {compare} = require('./score.js');
try {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--help') {
    console.log('ascent-compare "A1,A2,A3,A4,A5,A6,A7" "B1,B2,B3,B4,B5,B6,B7" or pipe two lines to stdin.');
  } else {
    const runs = args.length ? args : fs.readFileSync(0, 'utf8').trim().split(/\r?\n/);
    if (runs.length !== 2) throw new Error('Supply exactly two runs.');
    console.log(JSON.stringify(compare(...runs), null, 2));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
