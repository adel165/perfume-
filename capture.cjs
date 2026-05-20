const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 3000)); // Wait for initial animations
  
  // Screenshot 1: Hero
  await page.screenshot({ path: 'screenshot_hero.png' });
  
  // Scroll to Section 2 (Scent Profile)
  await page.evaluate(() => {
    document.querySelector('.overflow-y-auto').scrollBy(0, window.innerHeight);
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshot_sec2.png' });
  
  // Scroll to Section 3 (Molecular Composition)
  await page.evaluate(() => {
    document.querySelector('.overflow-y-auto').scrollBy(0, window.innerHeight);
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshot_sec3.png' });

  // Scroll to Section 4 (Craftsmanship)
  await page.evaluate(() => {
    document.querySelector('.overflow-y-auto').scrollBy(0, window.innerHeight);
  });
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({ path: 'screenshot_sec4.png' });

  await browser.close();
})();
