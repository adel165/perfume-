const fs = require('fs');

async function download() {
  try {
    const res = await fetch('https://slamdunk-five.vercel.app/assets/index-8ziUTF_H.js');
    const text = await res.text();
    console.log('Downloaded size:', text.length);
    console.log('Start of downloaded file:', text.substring(0, 500));
    fs.writeFileSync('reference_js.js', text, 'utf8');
  } catch (err) {
    console.error('Error downloading:', err);
  }
}

download();
