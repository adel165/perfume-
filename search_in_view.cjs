const fs = require('fs');
const code = fs.readFileSync('reference_js.js', 'utf8');

let index = 0;
while ((index = code.indexOf('in-view', index)) !== -1) {
  console.log(`Found "in-view" at position ${index}:`);
  console.log(`Snippet: ${code.substring(index - 100, index + 200).replace(/\n/g, ' ')}\n`);
  index += 7;
}
