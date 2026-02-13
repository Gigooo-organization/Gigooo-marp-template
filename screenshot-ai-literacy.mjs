import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage();

// Set viewport to 1280x720 (16:9 presentation ratio)
await page.setViewportSize({ width: 1280, height: 720 });

const htmlPath = path.resolve(__dirname, 'html/01-ai-literacy.html');
await page.goto(`file://${htmlPath}`);

// Wait for Marp to initialize
await page.waitForTimeout(1000);

// Create screenshots directory
const screenshotDir = path.resolve(__dirname, 'screenshots/01-ai-literacy');
if (!fs.existsSync(screenshotDir)) {
  fs.mkdirSync(screenshotDir, { recursive: true });
}

// Get total slide count from Marp's bespoke slides
const slideCount = await page.evaluate(() => {
  // Marp uses data-bespoke-marp-slide attribute
  const slides = document.querySelectorAll('[data-bespoke-marp-slide]');
  if (slides.length > 0) return slides.length;

  // Fallback: count section elements
  const sections = document.querySelectorAll('section.marpit');
  if (sections.length > 0) return sections.length;

  // Another fallback
  return document.querySelectorAll('svg[data-marpit-svg] > foreignObject > section').length;
});

console.log(`Total slides: ${slideCount}`);

if (slideCount === 0) {
  console.log('Warning: No slides detected. Taking single screenshot.');
  await page.screenshot({ path: `${screenshotDir}/slide-01.png` });
} else {
  // Screenshot each slide using keyboard navigation
  for (let i = 0; i < slideCount; i++) {
    if (i > 0) {
      // Press right arrow to go to next slide
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(300);
    }

    const filename = `slide-${String(i + 1).padStart(2, '0')}.png`;
    await page.screenshot({ path: `${screenshotDir}/${filename}` });
    console.log(`Captured: ${filename}`);
  }
}

await browser.close();
console.log(`\nAll screenshots saved to: ${screenshotDir}`);
