const fs = require('fs');

const filePath = 'C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md';
if (!fs.existsSync(filePath)) {
  console.log('File does not exist');
  process.exit(1);
}

const content = fs.readFileSync(filePath, 'utf8');

// Let's search for some patterns
const searchTerms = [
  'addEventListener',
  'wheel',
  'scrollY',
  'scrollTop',
  'window.innerHeight',
  'requestAnimationFrame',
  'scrollRef',
  'useRef',
  'useState',
  'three'
];

searchTerms.forEach(term => {
  const regex = new RegExp(`.{0,80}${term}.{0,80}`, 'gi');
  const matches = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    matches.push(match[0].trim());
    if (matches.length >= 5) break; // Limit to 5 matches per term
  }
  console.log(`=== Matches for "${term}" (${matches.length}) ===`);
  matches.forEach((m, idx) => console.log(`${idx + 1}: ${m}`));
  console.log('\n');
});
