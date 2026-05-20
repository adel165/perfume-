const fs = require('fs');
const code = fs.readFileSync('app_code.js', 'utf8');

const startIndex = code.indexOf('scrollTop', 5000);
const start = Math.max(0, startIndex - 200);
const end = Math.min(code.length, startIndex + 2500);

console.log('Snippet of 3D Scene scroll handling:');
console.log(code.substring(start, end));
