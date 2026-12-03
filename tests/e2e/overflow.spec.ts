import { expect, test, type Page } from "@playwright/test";

// "More projects" cards start minimized; open one before using its demo.
async function expandProject(page: Page, name: string) {
  await page.getByRole("button", { name, exact: true, expanded: false }).click();
}

const slugs = ["stride", "chaingo", "meander", "badminkuy", "restme", "trivoi", "cashier-system", "mazdu", "mentoring"];
const paths = ["/", ...slugs.map((s) => `/work/${s}`)];
const viewports = [
  { width: 360, height: 740 },
  { width: 1440, height: 900 },
];

test("Stride card loops the campaign ride and opens a playable demo", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  const card = page.getByRole("article", { name: "Stride" });
  const video = card.locator("video");
  await expect(video).toHaveAttribute("src", "/work/stride/card-ride.mp4");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => !el.paused && el.muted && el.loop)).toBe(true);

  await card.getByRole("button", { name: "Try it yourself" }).click();
  const demo = card.getByRole("group", { name: "Stride playable preview" });
  const rc = demo.getByRole("img", { name: /^Road captain’s/ });
  const dika = demo.getByRole("img", { name: /^Dika’s/ });
  await expect(rc).toHaveAttribute("src", /demo-rc-ride/);
  await demo.getByRole("button", { name: "Off route" }).click();
  await expect(rc).toHaveAttribute("alt", /Dika is off route/);
  await expect(dika).toHaveAttribute("alt", /You’re off route/);
  await demo.getByRole("button", { name: "No signal" }).click();
  await expect(rc).toHaveAttribute("src", /offline-prompt/);
  await expect(demo.locator(".stride-demo-offline")).toHaveCount(1);
  await demo.getByRole("button", { name: "Riding" }).click();
  await expect(demo.locator(".stride-demo-back")).toHaveCount(2);
  await expect(demo.getByText("Both phones say Back online")).toBeVisible();

  await card.getByRole("button", { name: "Watch the ride" }).click();
  await expect(card.locator("video")).toBeVisible();
  await card.getByRole("link").click();
  await expect(page).toHaveURL(/\/work\/stride$/);
});

test("Stride demo fits a 360px screen and the video stays still with reduced motion", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 360, height: 740 } });
  const page = await ctx.newPage();
  await page.goto("/#work");
  const card = page.getByRole("article", { name: "Stride" });
  await expect.poll(() => card.locator("video").evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  await card.getByRole("button", { name: "Try it yourself" }).click();
  const demo = card.getByRole("group", { name: "Stride playable preview" });
  await demo.getByRole("button", { name: "Off route" }).click();
  await expect(demo.getByRole("img", { name: /Dika is off route/ })).toBeVisible();
  for (const button of await demo.getByRole("button").all()) {
    const box = (await button.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await ctx.close();
});

test("RestMe loops its serving cues at rest and reacts on hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  await expandProject(page, "RestMe");
  const card = page.getByRole("article", { name: "RestMe" }).locator(".restme-card");
  await card.getByRole("button", { name: "Try it yourself" }).click();
  await page.mouse.move(0, 0);
  await card.scrollIntoViewIfNeeded();
  const burger = card.getByRole("button", { name: "Serve burger" });
  const dish = burger.locator(".restme-dish");
  const progress = card.locator(".restme-order-progress");

  const heading = card.getByRole("heading", { name: "RestMe" });
  await expect(heading).toHaveCSS("text-decoration-line", "none");
  await expect(dish).toHaveCSS("animation-iteration-count", "infinite");
  await expect(progress).toHaveCSS("animation-iteration-count", "infinite");
  const barWidths = await progress.evaluate((bar) => {
    const [animation] = bar.getAnimations();
    const duration = animation.effect!.getComputedTiming().duration as number;
    animation.pause();
    return [0, 0.5, 0.98, 1.01].map((cycle) => {
      animation.currentTime = duration * cycle;
      return new DOMMatrix(getComputedStyle(bar).transform).a;
    });
  });
  expect(barWidths[0]).toBe(1);
  expect(barWidths[1]).toBeGreaterThan(0);
  expect(barWidths[1]).toBeLessThan(1);
  expect(barWidths.slice(2)).toEqual([0, 1]);
  await card.getByTestId("restme-monster").hover();
  await expect(heading).toHaveCSS("text-decoration-line", "underline");
  await expect(dish).toHaveCSS("animation-name", "restme-dish-float");
  await expect(progress).toHaveCSS("animation-name", "restme-order-drain");
  await burger.hover();
  const button = (await burger.boundingBox())!;
  await page.mouse.down();
  await expect(dish).toHaveCSS("animation-name", "none");
  await page.mouse.move(button.x + button.width / 2 - 12, button.y + button.height / 2, { steps: 3 });
  await page.mouse.up();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(dish).toHaveCSS("animation-name", "none");
  await expect(progress).toHaveCSS("animation-name", "none");
});

test("RestMe can serve and replay in the portfolio card", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  await expandProject(page, "RestMe");
  const card = page.getByRole("article", { name: "RestMe" });
  await card.getByRole("button", { name: "Try it yourself" }).click();
  const preview = card.getByRole("group", { name: "RestMe playable preview" });
  const burger = preview.getByRole("button", { name: "Serve burger" });
  await preview.scrollIntoViewIfNeeded();
  const kitchen = (await preview.boundingBox())!;
  const plate = (await burger.boundingBox())!;
  const monster = (await preview.getByTestId("restme-monster").boundingBox())!;
  const origin = { x: plate.x + plate.width / 2, y: plate.y + plate.height / 2 };

  await page.mouse.move(origin.x, origin.y);
  await page.mouse.down();
  await page.mouse.move(kitchen.x + kitchen.width * 0.15, kitchen.y + kitchen.height * 0.7, { steps: 6 });
  await page.mouse.up();
  await expect(preview.getByText("Drop the burger on the monster to serve it.")).toBeVisible();

  await page.mouse.move(origin.x, origin.y);
  await page.mouse.down();
  await page.mouse.move(monster.x + monster.width / 2, monster.y + monster.height / 2, { steps: 8 });
  await page.mouse.up();
  await expect(preview.getByText("Burger served!")).toBeVisible();

  await page.getByRole("button", { name: "All", exact: true }).hover();
  await preview.getByRole("button", { name: "Play again" }).press("Enter");
  await expect(burger.locator(".restme-dish")).toHaveCSS("animation-name", "restme-dish-float");
  await burger.press("Space");
  await expect(preview.getByText("Burger served!")).toBeVisible();
  await card.getByRole("link").click();
  await expect(page).toHaveURL(/\/work\/restme$/);
});

test("MazDu card loops the two-phone duel and opens a playable maze", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  await expandProject(page, "MazDu");
  const card = page.getByRole("article", { name: "MazDu" });
  await expect(card.locator("video")).toHaveAttribute("src", "/work/mazdu/card-duel.mp4");
  await card.getByRole("button", { name: "Try it yourself" }).click();
  const game = card.getByRole("group", { name: /MazDu playable preview/ });
  const diamond = game.getByRole("button", { name: /^Diamond/ });
  await expect(diamond).toBeDisabled();

  await game.focus();
  for (const key of ["ArrowRight", "ArrowRight", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown"]) await page.keyboard.press(key);
  await expect(game.getByText("You have a die. Press ◆ to freeze the bot.")).toBeVisible();
  await diamond.click();
  await expect(game.getByText("Bot frozen! Keep going.")).toBeVisible();
  await game.focus();
  for (const key of ["ArrowUp", "ArrowUp", "ArrowLeft", "ArrowLeft", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowDown", "ArrowRight",
    "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowDown", "ArrowDown", "ArrowRight", "ArrowRight", "ArrowRight", "ArrowRight"]) await page.keyboard.press(key);
  await expect(game.getByText("You win! The bot is still in the maze.")).toBeVisible();
  await game.getByRole("button", { name: "Play again" }).click();
  await expect(game.getByText(/Beat the bot/)).toBeVisible();
  await card.getByRole("button", { name: "Watch the duel" }).click();
  await expect(card.locator("video")).toBeVisible();
});

test("MazDu maze plays with taps and a held D-pad on a touch screen", async ({ browser }) => {
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await phone.goto("/#work");
    await phone.getByRole("button", { name: "MazDu", exact: true, expanded: false }).tap();
    await phone.getByRole("article", { name: "MazDu" }).getByRole("button", { name: "Try it yourself" }).tap();
    const game = phone.getByRole("group", { name: /MazDu playable preview/ });
    await game.getByRole("button", { name: "Move right" }).tap();
    await expect(game.getByText("Race down to the checkered tile.")).toBeVisible();
    await game.getByRole("button", { name: "Move right" }).tap();
    // Hold "down" with a mouse-style press: it keeps walking until the die at the end of the corridor.
    const down = (await game.getByRole("button", { name: "Move down" }).boundingBox())!;
    await phone.mouse.move(down.x + down.width / 2, down.y + down.height / 2);
    await phone.mouse.down();
    await expect(game.getByText("You have a die. Press ◆ to freeze the bot.")).toBeVisible();
    await phone.mouse.up();
    await game.getByRole("button", { name: /^Diamond/ }).tap();
    await expect(game.getByText("Bot frozen! Keep going.")).toBeVisible();
  } finally {
    await phone.close();
  }
});

test("RestMe can be served with a tap on a touch screen", async ({ browser }) => {
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await phone.goto("/#work");
    await phone.getByRole("button", { name: "RestMe", exact: true, expanded: false }).tap();
    await phone.getByRole("article", { name: "RestMe" }).getByRole("button", { name: "Try it yourself" }).tap();
    const preview = phone.getByRole("group", { name: "RestMe playable preview" });
    const burger = preview.getByRole("button", { name: "Serve burger" });
    const dish = burger.locator(".restme-dish");
    await expect(dish).toHaveCSS("animation-iteration-count", "infinite");
    await burger.tap();
    await expect(preview.getByText("Burger served!")).toBeVisible();
    await preview.getByRole("button", { name: "Play again" }).tap();
    await expect(dish).toHaveCSS("animation-name", "restme-dish-float");
  } finally {
    await phone.close();
  }
});

test("Chain-Go follows one crate alert from the sensor to the iPhone and back to the Mac", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  const card = page.getByRole("article", { name: "Chain-Go" });
  const preview = card.getByRole("region", { name: "Chain-Go shipment simulation" });
  await expect(preview.getByText("A sensor reads the crate")).toBeVisible();
  await expect(preview.getByText("Step 1 of 4")).toBeVisible();
  await expect(preview.getByRole("img", { name: /crate sensor unit/ })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const initialHeight = await card.evaluate((element) => element.clientHeight);

  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByRole("img", { name: /cab unit with its GPS antenna/ })).toBeVisible();
  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByText("17.3 °C · Target 10–13 °C")).toBeVisible();
  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByText("Action required", { exact: true })).toBeVisible();
  await expect(preview.getByText(/Check the cooler lid/)).toBeVisible();
  expect(await card.evaluate((element) => element.clientHeight)).toBe(initialHeight);
  await preview.getByRole("button", { name: "Mark as checked" }).press("Enter");
  await expect(preview.getByText("Checked by crew", { exact: true })).toBeVisible();
  await expect(preview.getByText("Done", { exact: true })).toBeVisible();
  expect(await card.evaluate((element) => element.clientHeight)).toBe(initialHeight);
  await expect(preview.getByRole("button", { name: "Replay" })).toBeFocused();
  await preview.getByRole("button", { name: "Replay" }).click();
  await expect(preview.getByText("A sensor reads the crate")).toBeVisible();
  await preview.getByRole("button", { name: /Crew’s iPhone/ }).click();
  await expect(preview.getByText("Action required", { exact: true })).toBeVisible();
  expect(await page.locator("body").textContent()).not.toMatch(/biki/i);
  await card.getByRole("link").click();
  await expect(page).toHaveURL(/\/work\/chaingo$/);
});

test("Chain-Go waits for the visitor instead of autoplaying", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.clock.install();
  await page.goto("/#work");
  const preview = page.getByRole("region", { name: "Chain-Go shipment simulation" });
  await preview.scrollIntoViewIfNeeded();
  await expect(preview.getByText("A sensor reads the crate")).toBeVisible();
  await page.clock.runFor(9000);
  await expect(preview.getByText("A sensor reads the crate")).toBeVisible();
});

test("Meander walks through the real prototype screens and links to the Figma prototype", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.clock.install();
  await page.goto("/#work");
  const card = page.getByRole("article", { name: "Meander" });
  const preview = card.getByRole("region", { name: "Meander quest preview" });
  const prototype = preview.getByRole("link", { name: "Figma prototype" });
  await expect(prototype).toHaveAttribute("href", /https:\/\/www\.figma\.com\/proto\/9ewKuUdZPBZ7qSvd6qEPG8\/Challenge-4\?node-id=2633-2882/);
  await expect(prototype).toHaveAttribute("target", "_blank");

  const initialHeight = await preview.evaluate((element) => element.clientHeight);
  expect(initialHeight).toBeGreaterThanOrEqual(440);
  await expect(preview.getByRole("img", { name: /labelled quest pin/ })).toBeVisible();

  await page.clock.runFor(7000);
  await expect(preview.getByRole("button", { name: /Find/ })).toHaveAttribute("aria-pressed", "true");
  await preview.getByRole("button", { name: /Quest/ }).click();
  await expect(preview.getByRole("button", { name: /Quest/ })).toHaveAttribute("aria-pressed", "true");
  await preview.getByRole("button", { name: /Keep/ }).click();
  await expect(preview.getByText("Take home a photo strip of the walk.")).toBeVisible();
  await expect(preview.getByRole("img", { name: /photo strip made from the three quest photos/ })).toBeVisible();
  await page.clock.runFor(7000);
  await expect(preview.getByRole("button", { name: /Keep/ })).toHaveAttribute("aria-pressed", "true");
  expect(await preview.evaluate((element) => element.clientHeight)).toBe(initialHeight);

  await card.locator('a[href="/work/meander"]').click();
  await expect(page).toHaveURL(/\/work\/meander$/);
});

for (const width of [390, 1440]) {
  test(`BadminKuy scores 4-4 -> 5-4 -> 5-5, keeps card height stable, and resets at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#work");
    await expandProject(page, "BadminKuy");
    const card = page.getByRole("article", { name: "BadminKuy" });
    const preview = card.getByRole("group", { name: "BadminKuy interactive scorekeeper" });
    const blue = preview.getByRole("button", { name: /\+1 Blue/ });
    const red = preview.getByRole("button", { name: /\+1 Red/ });
    const reset = preview.getByRole("button", { name: "Reset" });

    await expect(preview.getByText("Tap the team that won the rally.")).toBeVisible();
    await expect(blue).toBeVisible();
    await expect(red).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const initialHeight = await card.evaluate((el) => el.clientHeight);

    await expect(blue).toContainText("4");
    await expect(red).toContainText("4");
    await expect(preview.getByText("Team Blue · Player 1")).toBeVisible();
    await expect(preview.getByText(/Serve from Right/)).toBeVisible();

    await blue.focus();
    await page.keyboard.press("Enter");
    await expect(blue).toContainText("5");
    await expect(preview.getByText("Team Blue · Player 1")).toBeVisible();
    await expect(preview.getByText(/Serve from Left/)).toBeVisible();
    expect(await card.evaluate((el) => el.clientHeight)).toBe(initialHeight);

    await red.click();
    await expect(red).toContainText("5");
    await expect(preview.getByText("Team Red · Player 1")).toBeVisible();
    await expect(preview.getByText(/Serve from Left/)).toBeVisible();
    expect(await card.evaluate((el) => el.clientHeight)).toBe(initialHeight);

    await reset.focus();
    await page.keyboard.press("Enter");
    await expect(blue).toContainText("4");
    await expect(red).toContainText("4");
    await expect(preview.getByText("Team Blue · Player 1")).toBeVisible();
    await expect(preview.getByText(/Serve from Right/)).toBeVisible();

    await card.getByRole("link").click();
    await expect(page).toHaveURL(/\/work\/badminkuy$/);
  });
}

test("BadminKuy respects reduced motion and fits 320px without overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  await expandProject(page, "BadminKuy");
  const preview = page.getByRole("article", { name: "BadminKuy" }).getByRole("group", { name: "BadminKuy interactive scorekeeper" });
  await preview.getByRole("button", { name: /\+1 Blue/ }).click();
  await expect(preview.locator(".badminkuy-pop").first()).toHaveCSS("animation-name", "none");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

for (const width of [390, 1440]) {
  test(`TriVoi toggles singers, plays choir, expands from its mini card, and opens case study at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#work");
    await expandProject(page, "TriVoi");
    const card = page.getByRole("article", { name: "TriVoi" });
    const preview = card.getByRole("group", { name: "TriVoi interactive choir preview" });
    await expect(preview.getByText("4/4 active")).toBeVisible();


    const dika = preview.getByRole("button", { name: /Dika/ });
    await dika.click();
    await expect(preview.getByText("3/4 active")).toBeVisible();
    await preview.getByRole("button", { name: "Play choir" }).click();
    await expect(preview.getByText("3 parts singing together!")).toBeVisible();
    await preview.getByRole("button", { name: "Stop" }).click();

    await card.getByRole("link").click();
    await expect(page).toHaveURL(/\/work\/trivoi$/);
  });
}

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

for (const width of [320, 390, 768, 1024, 1280, 1440]) {
  test(`hero shows the whole name on one line at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const name = page.getByRole("heading", { level: 1, name: "Rahmandhika" });
    await expect(name).toBeVisible();
    const fit = await name.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(el);
      const text = range.getBoundingClientRect();
      return { overflow: el.scrollWidth - el.clientWidth, left: text.left, right: text.right, lines: range.getClientRects().length, box: box.right };
    });
    expect(fit.overflow).toBeLessThanOrEqual(0);
    expect(fit.left).toBeGreaterThanOrEqual(0);
    expect(fit.right).toBeLessThanOrEqual(width);
    expect(fit.lines).toBe(1);
  });
}

test("reduced motion keeps the background, entrance and photo still", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("/");
  for (const blob of await page.locator(".bg-floor, .enter, .reveal").all()) {
    expect(await blob.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  }
  await ctx.close();
});

test("scroll reveals never leave a block faded once it is on screen", async ({ page }) => {
  await page.goto("/");
  await page.waitForTimeout(500);
  const footer = page.locator("footer .reveal");
  expect(await footer.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect.poll(() => footer.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  for (const block of await page.locator(".reveal").all()) {
    await block.scrollIntoViewIfNeeded();
    await expect.poll(() => block.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
  }
});

test("reduced motion shows every scroll block without a fade", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.waitForTimeout(500);
  expect(await page.locator("footer .reveal").evaluate((el) => el.getAnimations().length)).toBe(0);
  await ctx.close();
});

test("scrolling moves the 3D background floor", async ({ page }) => {
  await page.goto("/");
  expect(await page.locator(".bg-floor").evaluate((el) => getComputedStyle(el).animationName)).toBe("floor-travel");
});

test("every image has alt text", async ({ page }) => {
  for (const path of ["/", "/work/stride", "/work/mazdu"]) {
    await page.goto(path);
    const missing = await page.locator("img:not([alt]), img[alt='']").count();
    expect(missing, path).toBe(0);
  }
});

test("theme toggle switches, persists across reloads, and paints the saved theme first", async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: "light", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");
  const toggle = page.getByRole("button", { name: "Dark mode" });
  await toggle.click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  // The inline head script must set the theme before any client code runs.
  await page.route("**/_next/static/chunks/**", (route) => route.abort());
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await ctx.close();
});

test("first visit follows the system dark theme", async ({ browser }) => {
  const ctx = await browser.newContext({ colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(17, 18, 22)");
  await ctx.close();
});

test("featured cards tilt toward the mouse and hero layers follow the pointer", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  const tilt = page.locator(".tilt").first();
  const box = (await tilt.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.2);
  await expect.poll(() => tilt.evaluate((el) => getComputedStyle(el).transform)).not.toBe("none");
  await page.mouse.move(box.x - 40, box.y - 40);
  await expect.poll(() => tilt.evaluate((el) => el.parentElement!.style.getPropertyValue("--tx"))).toBe("");

  await page.goto("/");
  await page.mouse.move(100, 100);
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--px"))).not.toBe("");
});

test("Pause animations freezes looping animations and the RestMe video, and remembers it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  const toggle = page.getByRole("button", { name: "Pause animations" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  const strideVideo = page.getByRole("article", { name: "Stride" }).locator("video");
  await expect.poll(() => strideVideo.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  await expandProject(page, "RestMe");
  const video = page.getByRole("article", { name: "RestMe" }).locator("video");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await page.getByRole("button", { name: "Pause animations" }).click();
  await expect.poll(() => page.getByRole("article", { name: "Stride" }).locator("video").evaluate((el: HTMLVideoElement) => el.paused)).toBe(false);
});

test("opening a project from a card keeps the title and lands on the case study", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  await page.getByRole("article", { name: "Cashier System" }).getByRole("link").click();
  await expect(page).toHaveURL(/\/work\/cashier-system$/);
  await expect(page.getByRole("heading", { level: 1, name: "Cashier System" })).toBeVisible();
  await page.getByRole("link", { name: "All work", exact: true }).click();
  await expect(page).toHaveURL(/\/#work$/);
});
