import { expect, test } from "@playwright/test";

test("Before and After slide the highlight without shifting the card or exposing both sets of links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const { route, label, afterCount } of [
    { route: "meander", label: "Quest route", afterCount: 1 },
    { route: "stride", label: "Navigation", afterCount: 2 },
  ]) {
    await page.goto(`/work/${route}`);
    const group = page.getByRole("group", { name: new RegExp(`^${label}:`) });
    const figure = group.locator("..");
    const before = group.getByRole("button", { name: "Before" });
    const after = group.getByRole("button", { name: "After" });
    const links = figure.getByRole("link", { name: /Open full-size screen/ });
    const pillStyle = () => group.evaluate((element) => {
      const style = getComputedStyle(element, "::before");
      return { transform: style.transform, duration: style.transitionDuration };
    });

    await expect(after).toHaveAttribute("aria-pressed", "true");
    await expect(links).toHaveCount(afterCount);
    const initialHeight = (await figure.boundingBox())!.height;
    expect(await pillStyle()).toMatchObject({ duration: "0.2s" });

    await before.focus();
    await page.keyboard.press("Space");
    await expect(before).toBeFocused();
    await expect(before).toHaveAttribute("aria-pressed", "true");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("href", /-before\.webp$/);
    await expect.poll(async () => (await pillStyle()).transform).toBe("none");
    expect((await figure.boundingBox())!.height).toBe(initialHeight);

    await page.getByRole("button", { name: "Pause animations" }).click();
    await after.click();
    expect((await pillStyle()).duration).toBe("0s");
    await expect(links).toHaveCount(afterCount);
    expect((await figure.boundingBox())!.height).toBe(initialHeight);

    await page.getByRole("button", { name: "Pause animations" }).click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await before.click();
    expect(await pillStyle()).toEqual({ duration: "0s", transform: "none" });
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
});
