import { expect, test } from "@playwright/test";

const slugs = ["stride", "chaingo", "meander", "badminkuy", "restme", "trivoi", "cashier-system", "mazdu", "mentoring"];
const paths = ["/", ...slugs.map((s) => `/work/${s}`)];
const viewports = [
  { width: 360, height: 740 },
  { width: 1440, height: 900 },
];

test("Stride’s three screens fan out on hover and keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  const link = page.getByRole("article", { name: "Stride" }).getByRole("link");
  const phones = link.locator(".stride-card-phone");
  await expect(phones).toHaveCount(3);

  const positions = () => phones.evaluateAll((images) => images.map((img) => {
    const phone = img.getBoundingClientRect();
    const card = img.closest("a")!.getBoundingClientRect();
    return { x: phone.x + phone.width / 2 - card.x, y: phone.top - card.top };
  }));

  const resting = await positions();
  await link.hover();
  await expect.poll(async () => {
    const [left, center, right] = await positions();
    return left.x < resting[0].x - 8 && left.y < resting[0].y - 8
      && Math.abs(center.x - resting[1].x) < 2 && center.y < 0
      && right.x > resting[2].x + 8 && right.y < resting[2].y - 8;
  }).toBe(true);

  await page.getByRole("button", { name: "All", exact: true }).hover();
  await expect.poll(positions).toEqual(resting);
  await page.keyboard.press("Tab");
  await link.focus();
  await expect.poll(async () => (await positions())[1].y).toBeLessThan(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await link.hover();
  await expect.poll(positions).toEqual(resting);
});

test("BadminKuy’s title fits on one line across viewport sizes", async ({ page }) => {
  await page.goto("/work/badminkuy");
  await page.evaluate(() => document.fonts.ready);
  const title = page.getByRole("heading", { name: "BadminKuy", exact: true });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    const result = await title.evaluate((heading) => {
      const range = document.createRange();
      range.selectNodeContents(heading);
      return {
        lines: range.getClientRects().length,
        spareWidth: heading.getBoundingClientRect().right - range.getBoundingClientRect().right,
      };
    });
    expect(result.lines, `${width}px`).toBe(1);
    expect(result.spareWidth, `${width}px`).toBeGreaterThan(0);
  }
});

for (const vp of viewports) {
  for (const path of paths) {
    test(`${path} fits a ${vp.width}px screen`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      // Clipped content doesn't scroll, so also check nothing in <main> pokes past the screen edge.
      const offenders = await page.evaluate(() => {
        const w = window.innerWidth;
        return [...document.querySelectorAll("main *")]
          .filter((el) => !el.closest("[aria-hidden='true']"))
          .filter((el) => el.getBoundingClientRect().right > w + 1)
          .map((el) => `${el.tagName}.${(el.className || "").toString().slice(0, 40)}`)
          .slice(0, 5);
      });
      expect(offenders).toEqual([]);
    });
  }
}

test("reduced motion shows the whole name, still and on screen", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 360, height: 740 } });
  const page = await ctx.newPage();
  await page.goto("/");
  const name = await page.locator(".marquee-track").evaluate((el) => getComputedStyle(el).animationName);
  expect(name).toBe("none");
  await expect(page.locator(".marquee-track")).toBeHidden();
  const still = page.locator(".marquee-static");
  await expect(still).toBeVisible();
  await expect(still).toHaveText("RAHMANDHIKA");
  const box = await still.boundingBox();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(360);
  await ctx.close();
});

test("normal motion shows only the moving name", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".marquee-track")).toBeVisible();
  await expect(page.locator(".marquee-static")).toBeHidden();
});

test("every image has alt text", async ({ page }) => {
  for (const path of ["/", "/work/stride", "/work/mazdu"]) {
    await page.goto(path);
    const missing = await page.locator("img:not([alt]), img[alt='']").count();
    expect(missing, path).toBe(0);
  }
});
