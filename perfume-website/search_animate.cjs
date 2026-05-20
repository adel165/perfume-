const fs = require('fs');
const code = fs.readFileSync('app_code.js', 'utf8');

let index = 0;
let count = 0;
while ((index = code.indexOf('animate-item', index)) !== -1 && count < 10) {
  console.log(`Found "animate-item" at position ${index}:`);
  console.log(`Snippet: ${code.substring(index - 100, index + 350).replace(/\n/g, ' ')}\n`);
  index += 12;
  count++;
}
