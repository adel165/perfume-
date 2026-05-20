const fs = require('fs');
const content = fs.readFileSync('reference_js.js', 'utf8');

const queries = [
  'ELITE CONTROL',
  'PERFORMANCE METRICS',
  'PERFECT FLIGHT',
  'AERODYNAMICS',
  'bounce consistency',
  'DEFY GRAVITY',
  'THE CHAMPION',
  'azimuth',
  'elevation',
  'drag coefficient',
  'rotational stability',
  'microfiber',
];

queries.forEach((q) => {
  const index = content.toLowerCase().indexOf(q.toLowerCase());
  if (index !== -1) {
    console.log(`Found "${q}" at position ${index}:`);
    const start = Math.max(0, index - 150);
    const end = Math.min(content.length, index + 350);
    console.log(`Snippet: ${content.substring(start, end).replace(/\n/g, ' ')}\n`);
  } else {
    console.log(`"${q}" NOT found\n`);
  }
});
