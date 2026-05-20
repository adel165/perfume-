const fs = require('fs');
const content = fs.readFileSync('reference_js.js', 'utf8');

// The application code starts around position 1260000. Let's save the last 350KB of the file to a separate file, so we can examine the React component definitions.
const appCode = content.substring(1240000);
fs.writeFileSync('app_code.js', appCode, 'utf8');
console.log('App code size:', appCode.length);
