const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

// Find all matches for strings containing .glb or assets or vercel
const matches = [];
const regex = /["'`][^"'`]*\.(glb|gltf|bin|png|jpg|svg|json)[^"'`]*["'`]/gi;
let match;
while ((match = regex.exec(content)) !== null) {
  matches.push(match[0]);
}

console.log('Matches:', matches.slice(0, 50));
