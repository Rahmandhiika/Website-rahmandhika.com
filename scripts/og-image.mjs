// Captures the dev-only /dev/og page into app/opengraph-image.png (1200x630).
// Usage: start `npm run dev`, then `node scripts/og-image.mjs [baseUrl]`.
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" });
await page.goto(`${base}/dev/og`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
await page.screenshot({ path: "app/opengraph-image.png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
console.log("app/opengraph-image.png updated");
