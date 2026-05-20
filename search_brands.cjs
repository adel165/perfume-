const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Osama P.C\\.gemini\\antigravity\\brain\\251cb905-cd0e-4b74-bcf3-194d40ce33aa\\.system_generated\\steps\\34\\content.md', 'utf8');

const queries = [
  'DUNK',
  'dunk',
  'SLAM',
  'slam',
  'Orange',
  'orange',
  'Sauvage',
  'sauvage',
  'Essence',
  'essence',
];

queries.forEach((q) => {
  const index = content.toLowerCase().indexOf(q.toLowerCase());
  if (index !== -1) {
    console.log(`Found "${q}" at position ${index}:`);
    const start = Math.max(0, index - 200);
    const end = Math.min(content.length, index + 300);
    console.log(`Snippet: ${content.substring(start, end).replace(/\n/g, ' ')}\n`);
  } else {
    console.log(`"${q}" NOT found\n`);
  }
});
