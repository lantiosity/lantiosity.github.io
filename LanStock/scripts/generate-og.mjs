import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const root = process.cwd();
const server = await createServer({
  root,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 4174, strictPort: false }
});

let browser;
try {
  await server.listen();
  const address = server.httpServer?.address();
  const port = typeof address === 'object' && address ? address.port : 4174;

  browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${port}/scripts/og-card.html`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  const out = path.join(root, 'public', 'og-image.png');
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  const buf = await fs.readFile(out);
  console.log(`og-image.png written: ${(buf.length / 1024).toFixed(0)} KB`);
  await context.close();
} finally {
  if (browser) await browser.close();
  await server.close();
}
