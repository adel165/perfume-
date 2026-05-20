const fs = require('fs');

const filePath = 'C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md';
if (!fs.existsSync(filePath)) {
  console.log('File does not exist');
  process.exit(1);
}

const content = fs.readFileSync(filePath, 'utf8');

const searchTerms = [
  'dunk',
  'slam',
  'orange',
  'model',
  'active',
  'section',
  'progress',
  'points'
];

searchTerms.forEach(term => {
  const regex = new RegExp(`.{0,100}${term}.{0,100}`, 'gi');
  const matches = [];
  let match;
  while ((match = regex.exec(content)) !== null) {
    matches.push(match[0].trim());
    if (matches.length >= 10) break;
  }
  console.log(`=== Matches for "${term}" (${matches.length}) ===`);
  matches.forEach((m, idx) => console.log(`${idx + 1}: ${m}`));
  console.log('\n');
});
