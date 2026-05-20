const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

const lines = content.split('\n');
console.log('Line summary:');
lines.forEach((line, index) => {
  if (line.length > 500) {
    console.log(`Line ${index}: length ${line.length}, start: "${line.substring(0, 100)}..."`);
  }
});
