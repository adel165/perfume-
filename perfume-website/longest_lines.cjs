const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

const lines = content.split('\n');
const lineLengths = lines.map((line, index) => ({ index, length: line.length }));
lineLengths.sort((a, b) => b.length - a.length);

console.log('Top 10 longest lines:');
for (let i = 0; i < Math.min(10, lineLengths.length); i++) {
  const line = lines[lineLengths[i].index];
  console.log(`Rank ${i}: Line ${lineLengths[i].index}, length: ${lineLengths[i].length}, snippet: "${line.substring(0, 100)}... [truncated] ...${line.substring(line.length - 100)}"`);
}
