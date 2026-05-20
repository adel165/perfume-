const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

console.log('File length:', content.length);
console.log('First 500 characters:', content.substring(0, 500));
console.log('Is it mostly libraries? Let\'s see if there is any mention of React or Three.js.');
const lines = content.split('\n');
console.log('Number of lines:', lines.length);
for (let i = 0; i < Math.min(20, lines.length); i++) {
  console.log(`Line ${i}: length ${lines[i].length}, start: "${lines[i].substring(0, 80)}"`);
}
