const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

console.log('Starts with HTML?', content.includes('<!DOCTYPE html>') || content.includes('<html'));
console.log('First 200 chars:', content.substring(0, 200));
