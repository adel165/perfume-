const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

const lines = content.split('\n');
console.log('Lines 99 to end:');
for (let i = 99; i < lines.length; i++) {
  console.log(`Line ${i}: length ${lines[i].length}, snippet: "${lines[i].substring(0, 200)}..."`);
}
