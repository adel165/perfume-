const fs = require('fs');
const code = fs.readFileSync('app_code.js', 'utf8');

let index = 0;
while ((index = code.indexOf('scrollTop', index)) !== -1) {
  console.log(`Found "scrollTop" at position ${index}:`);
  console.log(`Snippet: ${code.substring(index - 150, index + 350).replace(/\n/g, ' ')}\n`);
  index += 9;
}
