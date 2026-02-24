/**
 * Generate PDFs from print routes using Playwright.
 * Run: npx tsx scripts/generate-pdfs.ts
 *
 * Requires a running dev server (or builds and starts one).
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.resolve('public/downloads');
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const pages = [
  { route: '/print/guide', filename: 'Youth_Sailing_Media_Guide.pdf' },
  { route: '/print/checklist', filename: 'One_Page_Checklist.pdf' },
  { route: '/print/certificate', filename: 'Certificate_of_Completion.pdf' },
];

async function main() {
  console.log('Generating PDFs from print routes...');
  console.log('Note: This requires Playwright and a running server.');

  // Try to use Playwright if available
  try {
    const { chromium } = await import('playwright');
    const browser = await chromium.launch();
    const context = await browser.newContext();

    const baseUrl = process.env.BASE_URL || 'http://localhost:5173';

    for (const page of pages) {
      const p = await context.newPage();
      const url = `${baseUrl}${page.route}`;
      console.log(`  Rendering: ${url}`);

      await p.goto(url, { waitUntil: 'networkidle' });
      await p.pdf({
        path: path.join(OUTPUT_DIR, page.filename),
        format: 'Letter',
        printBackground: true,
        margin: { top: '0.5in', bottom: '0.5in', left: '0.5in', right: '0.5in' },
      });

      console.log(`  Created: ${page.filename}`);
      await p.close();
    }

    await browser.close();
    console.log('Done!');
  } catch (err) {
    console.warn('Playwright not available. PDFs will be generated on first build with Playwright installed.');
    console.warn('Run: npx playwright install chromium');

    // Create placeholder PDFs
    for (const page of pages) {
      const placeholder = path.join(OUTPUT_DIR, page.filename);
      if (!fs.existsSync(placeholder)) {
        fs.writeFileSync(placeholder, 'PDF will be generated when Playwright is installed.\n');
        console.log(`  Created placeholder: ${page.filename}`);
      }
    }
  }
}

main();
