import { expect, test } from "@playwright/test";

for (const route of [
  { home: "/", exam: "/sqlp-developer", query: "SQLD", width: 320, blog: "/blog", lang: "ko" },
  { home: "/en", exam: "/en/foodsafe-level-1", query: "FOODSAFE", width: 1440, blog: "/en/blog", lang: "en" },
]) {
  test(`${route.lang} learner recovers from a missing page and reaches practice results by keyboard`, async ({ page }) => {
    await page.setViewportSize({ width: route.width, height: 900 });
    const missing = await page.goto(`${route.home.replace(/\/$/, "")}/missing-exam-fixture`);
    expect(missing?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", route.lang);
    const returnLink = page.getByRole("main").getByRole("link");
    await expect(returnLink).toHaveAttribute("href", route.home);
    await returnLink.focus();
    await page.keyboard.press("Enter");
    const blog = page.locator(`header nav a[href="${route.blog}"]`);
    await expect(blog).toBeInViewport();
    await blog.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("main article").first().getByRole("heading")).toBeVisible();
    await page.goBack();

    const search = page.getByRole("searchbox");
    await search.fill("no-such-exam-fixture");
    await page.locator(".empty-state button").focus();
    await page.keyboard.press("Enter");
    await expect(search).toBeFocused();
    await search.fill(route.query);
    const exam = page.locator(`.exam-list a[href="${route.exam}"]`);
    await exam.focus();
    await page.keyboard.press("Enter");
    const firstChoice = page.locator(".choice input").first();
    await firstChoice.focus();
    await page.keyboard.press("Space");
    await page.locator(".practice-primary").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".answer-feedback")).toBeVisible();
    await expect(page.locator(".question-grid button").first().locator(".map-status")).toBeVisible();
    const last = page.locator(".question-grid button").last();
    await last.focus();
    await page.keyboard.press("Enter");
    await page.locator(".skip-button").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#practice-result")).toBeFocused();
    await expect(page.locator(".result-stats")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
