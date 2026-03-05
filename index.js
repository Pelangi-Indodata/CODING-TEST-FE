'use strict';

const fs = require('fs');

const inputString = fs.readFileSync('input.txt', 'utf-8').split('\n');
let currentLine = 0;

function readLine() {
  return inputString[currentLine++];
}

function manipulateStudentRecord(obj, operation, prop, newValue) {  
  // TODO: Implementasikan fungsi disini
}


function main() {
  const ws = fs.createWriteStream('output.txt');

  const n = parseInt(readLine().trim(), 10);

  const obj = {};

  for (let i = 0; i < n; ++i) {
    const params = readLine().trim().split(' ');
    const k = params[0];
    const v = params[1];
    obj[k] = v;
  }

  const params = readLine().trim().split(' ');
  const result = manipulateStudentRecord(obj, params[0], params[1], params[2]);

  Object.keys(result).sort().forEach(k => {
    ws.write(`${k} ${result[k]}\n`);
  });

  ws.end();
}

main();

module.exports = { manipulateStudentRecord };