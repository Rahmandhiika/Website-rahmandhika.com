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

test("Stride lifts each screen individually after a subtle card hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#work");
  const link = page.getByRole("article", { name: "Stride" }).getByRole("link");
  const phones = link.locator(".stride-card-screen");
  await expect(phones).toHaveCount(3);

  const positions = () => phones.evaluateAll((images) => images.map((img) => {
    const phone = img.getBoundingClientRect();
    const card = img.closest("a")!.getBoundingClientRect();
    return { x: phone.x + phone.width / 2 - card.x, y: phone.top - card.top };
  }));

  // The card tilt shifts phones by a fraction of a pixel with the pointer, so compare to 1 px.
  const near = (expected: { x: number; y: number }[]) => async () =>
    (await positions()).every(({ x, y }, i) => Math.abs(x - expected[i].x) < 1 && Math.abs(y - expected[i].y) < 1);

  const resting = await positions();
  const heading = link.getByRole("heading", { name: "Stride" });
  await heading.hover();
  await expect(heading).toHaveCSS("text-decoration-line", "underline");
  await expect.poll(async () => {
    return (await positions()).every(({ y }, index) => y > 0 && resting[index].y - y > 4 && resting[index].y - y < 16);
  }).toBe(true);
  await link.evaluate((el) => Promise.all(el.getAnimations({ subtree: true })
    .filter((animation) => animation instanceof CSSTransition).map((animation) => animation.finished)));
  const spread = await positions();

  for (const [index, position] of ["left", "center", "right"].entries()) {
    await link.locator(`.stride-card-phone[data-position="${position}"]`).hover();
    await expect.poll(async () => {
      const current = await positions();
      const dx = current[index].x - spread[index].x;
      const movesInDirection = index === 0 ? dx < -5 : index === 2 ? dx > 5 : Math.abs(dx) < 2;
      return movesInDirection && spread[index].y - current[index].y > 28
        && current.every(({ y }, other) => other === index || Math.abs(y - spread[other].y) < 2);
    }).toBe(true);
    await heading.hover();
    await expect.poll(near(spread)).toBe(true);
  }

  await page.getByRole("button", { name: "All", exact: true }).hover();
  await expect.poll(near(resting)).toBe(true);
  await page.keyboard.press("Tab");
  await link.focus();
  // Focus spreads the phones like hover, without the pointer tilt.
  await expect.poll(async () => (await positions()).every(({ y }, index) =>
    resting[index].y - y > 4 && resting[index].y - y < 16)).toBe(true);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await link.locator('.stride-card-phone[data-position="center"]').hover();
  await expect.poll(async () => (await positions()).every(({ x, y }, index) =>
    Math.abs(x - resting[index].x) < 0.1 && Math.abs(y - resting[index].y) < 0.1,
  )).toBe(true);
});

for (const width of [390, 1440]) {
  test(`Stride plays the offline voice scene on its own at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#work");
    const link = page.getByRole("article", { name: "Stride" }).getByRole("link");
    const live = link.locator(".stride-live");
    const prompt = live.locator(".stride-live-prompt");

    // Runs without hover: the prompt reaches full opacity on its own.
    await page.mouse.move(0, 0);
    await expect.poll(() => prompt.evaluate((el) => +getComputedStyle(el).opacity), { timeout: 12_000 }).toBeGreaterThan(0.95);

    const sceneAt = (seconds: number) => live.evaluate((el, ms) => {
      el.getAnimations({ subtree: true }).forEach((animation) => {
        const name = (animation as CSSAnimation).animationName;
        if (name !== "stride-talk" && name !== "stride-ring") { animation.pause(); animation.currentTime = ms; }
      });
      const opacity = (selector: string) => +getComputedStyle(el.querySelector(selector)!).opacity;
      const clipWidth = el.querySelector(".stride-live-clip")!.getBoundingClientRect().width;
      return {
        eta: opacity(".stride-live-eta"), prompt: opacity(".stride-live-prompt"),
        backOnline: opacity(".stride-live-back-online"),
        voice: opacity(".stride-live-voice"),
        promptScale: el.querySelector(".stride-live-prompt")!.getBoundingClientRect().width / clipWidth,
        backOnlineScale: el.querySelector(".stride-live-back-online")!.getBoundingClientRect().width / clipWidth,
      };
    }, seconds * 1000);

    expect(await sceneAt(1)).toMatchObject({ eta: 1, prompt: 0, backOnline: 0, voice: 1 });
    const prompting = await sceneAt(4.5);
    expect(prompting).toMatchObject({ eta: 0, prompt: 1, backOnline: 0, voice: 0 });
    expect(prompting.promptScale).toBeGreaterThan(1.15);
    expect(await sceneAt(7.5)).toMatchObject({ eta: 1, prompt: 0, backOnline: 0, voice: 1 });
    const backOnline = await sceneAt(10.2);
    expect(backOnline).toMatchObject({ eta: 1, prompt: 0, backOnline: 1, voice: 1 });
    expect(backOnline.backOnlineScale).toBeGreaterThan(1.15);

    await link.click();
    await expect(page).toHaveURL(/\/work\/stride$/);
  });
}

test("Stride shows the offline prompt still when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  const live = page.getByRole("article", { name: "Stride" }).locator(".stride-live");
  await expect(live.getByRole("img")).toHaveAttribute("src", /offline-prompt/);
  expect(await live.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  for (const overlay of [".stride-live-eta", ".stride-live-prompt", ".stride-live-back-online", ".stride-live-voice"]) {
    await expect(live.locator(overlay)).toHaveCSS("opacity", "0");
  }
  await expect(live.locator(".stride-live-signal")).toBeHidden();
});

test("RestMe loops its serving cues at rest and lifts on hover", async ({ page }) => {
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
  await expect(card).toHaveCSS("translate", "0px -1px");
  await expect(dish).toHaveCSS("animation-name", "restme-dish-float");
  await expect(progress).toHaveCSS("animation-name", "restme-order-drain");
  await burger.hover();
  const button = (await burger.boundingBox())!;
  await page.mouse.down();
  await expect(dish).toHaveCSS("animation-name", "none");
  await page.mouse.move(button.x + button.width / 2 - 12, button.y + button.height / 2, { steps: 3 });
  await page.mouse.up();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(card).toHaveCSS("translate", "none");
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

test("ChainGO follows a crate through both hardware units and acknowledges the iPhone alert", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  const card = page.getByRole("article", { name: "ChainGO" });
  const preview = card.getByRole("region", { name: "ChainGO shipment simulation" });
  await expect(preview.getByText("Temperature above target")).toBeVisible();
  await expect(preview.getByRole("button", { name: "Play preview" })).toBeEnabled();
  await page.evaluate(() => document.fonts.ready);
  const initialHeight = await card.evaluate((element) => element.clientHeight);

  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByRole("img", { name: /original cargo sensor/ })).toBeVisible();
  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByRole("img", { name: /original front-cab/ })).toBeVisible();
  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByText("17.3 °C · Target 10–13 °C")).toBeVisible();
  await preview.getByRole("button", { name: "Next step" }).click();
  await expect(preview.getByText("Action required", { exact: true })).toBeVisible();
  await expect(preview.getByText(/Check the cooler lid/)).toBeVisible();
  await expect(preview.locator(".chaingo-preview-stage").getByRole("button")).toHaveCount(0);
  expect(await card.evaluate((element) => element.clientHeight)).toBe(initialHeight);
  await preview.getByRole("button", { name: "Mark as checked" }).press("Enter");
  await expect(preview.getByText("Alert handled", { exact: true })).toBeVisible();
  expect(await card.evaluate((element) => element.clientHeight)).toBe(initialHeight);
  await expect(preview.getByRole("button", { name: "Replay shipment" })).toBeFocused();
  await preview.getByRole("button", { name: "Replay shipment" }).click();
  await expect(preview.getByText("Temperature above target")).toBeVisible();
  await card.getByRole("link").click();
  await expect(page).toHaveURL(/\/work\/chaingo$/);
});

test("ChainGO plays in view and pauses at the iPhone alert", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.clock.install();
  await page.goto("/#work");
  const preview = page.getByRole("region", { name: "ChainGO shipment simulation" });
  await preview.scrollIntoViewIfNeeded();
  await expect(preview.getByRole("button", { name: "Pause preview" })).toBeVisible();
  await expect(preview.getByText("Cargo sensor", { exact: true })).toBeVisible({ timeout: 5000 });
  await page.clock.runFor(3100);
  await expect(preview.getByText("Relaying reading", { exact: true })).toBeVisible();
  await page.clock.runFor(3100);
  await expect(preview.getByText("Shipment detail", { exact: true })).toBeVisible();
  await page.clock.runFor(3100);
  await expect(preview.getByRole("button", { name: "Mark as checked" })).toBeVisible();
  await page.clock.runFor(6000);
  await expect(preview.getByRole("button", { name: "Mark as checked" })).toBeVisible();
});

test("Meander starts at the Academy pin and turns the three quest photos into a strip", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#work");
  const card = page.getByRole("article", { name: "Meander" });
  const preview = card.getByRole("region", { name: "Meander quest preview" });
  const initialHeight = await preview.evaluate((element) => element.clientHeight);
  await preview.getByRole("button", { name: "Apple Developer Academy" }).press("Enter");
  await expect(preview.getByText("0 / 3 found")).toBeVisible();

  await expect(preview.getByRole("button", { name: "Quest 2 Locked" })).toBeDisabled();
  for (const [index, stop] of ["Quest 1", "Quest 2", "Quest 3"].entries()) {
    await preview.getByRole("button", { name: stop }).click();
    await expect(preview.getByRole("img", { name: `Reference photo for ${stop}` })).toBeVisible();
    const upload = preview.getByRole("button", { name: /Use sample photo/ });
    await expect(upload).toBeVisible();
    await expect(upload).toHaveCSS("border-top-style", "dashed");
    expect(await preview.evaluate((element) => element.clientHeight)).toBe(initialHeight);
    await upload.click();
    await expect(preview.getByText(`${index + 1} / 3 found`)).toBeVisible();
  }

  await preview.getByRole("button", { name: "View result" }).click();
  await expect(preview.getByText("Apple Developer Academy", { exact: true })).toBeVisible();
  await expect(preview.getByRole("heading", { name: "Your photo strip" })).toBeVisible();
  const photoStrip = preview.getByRole("img", { name: /Original Meander quest reward/ });
  await expect(photoStrip).toBeVisible();
  await photoStrip.evaluate((image: HTMLImageElement) => image.decode());
  expect(await preview.evaluate((element) => element.clientHeight)).toBe(initialHeight);
  const bounds = await photoStrip.boundingBox();
  expect(bounds!.height).toBeGreaterThan(bounds!.width * 2.4);
  await preview.getByRole("button", { name: "Walk again" }).click();
  await expect(preview.getByRole("button", { name: "Apple Developer Academy" })).toBeVisible();
  await card.getByRole("link").click();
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
  for (const blob of await page.locator(".bg-floor, .enter, .reveal, .stride-live-prompt").all()) {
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
  await expect.poll(() => tilt.evaluate((el) => el.style.getPropertyValue("--tx"))).toBe("");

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
  await expect(page.locator(".stride-live-prompt")).toHaveCSS("animation-play-state", "paused");
  await expandProject(page, "RestMe");
  const video = page.getByRole("article", { name: "RestMe" }).locator("video");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await page.getByRole("button", { name: "Pause animations" }).click();
  await expect(page.locator(".stride-live-prompt")).toHaveCSS("animation-play-state", "running");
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
