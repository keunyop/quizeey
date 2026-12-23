import { expect, test } from "@playwright/test";
import { sessionCookie } from "../src/lib/practice-session";

for (const route of [
  { home: "/", exam: "/sqlp-developer", query: "SQLD", examId: "5", width: 320, blog: "/blog", lang: "ko" },
  { home: "/en", exam: "/en/foodsafe-level-1", query: "FOODSAFE", examId: "240", width: 1440, blog: "/en/blog", lang: "en" },
] as const) {
  test(`${route.lang} learner recovers from a missing page and reaches practice results by keyboard`, async ({ page, context }) => {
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
    await expect(page).toHaveURL(route.exam);
    // The session cookie is written by the practice component after it mounts.
    // Wait for keyboard handlers before sending the first key to the server-rendered form.
    const cookieName = sessionCookie(route.lang, route.examId, 0);
    await expect.poll(async () => (await context.cookies()).some(cookie => cookie.name === cookieName)).toBe(true);
    const firstChoice = page.locator(".choice input").first();
    await firstChoice.focus();
    await page.keyboard.press("Space");
    await expect(firstChoice).toBeChecked();
    const checkAnswer = page.locator(".practice-primary");
    await expect(checkAnswer).toBeEnabled();
    await checkAnswer.focus();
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

test("a new focus choice before paint survives a jump to the final FOODSAFE question", async ({page, context}) => {
  await page.goto("/en/foodsafe-level-1");
  await expect.poll(async () => (await context.cookies()).some(c => c.name === sessionCookie("en", "240", 0))).toBe(true);
  const last = page.locator(".question-grid button").last();
  await last.focus();
  // Save callbacks scheduled by this one navigation event only. A second focus
  // choice can arrive before the browser runs its next animation frame.
  await last.evaluate(button => {
    const w = window as typeof window & { releaseNavFrame?: () => void };
    const raf = window.requestAnimationFrame;
    const queued: FrameRequestCallback[] = [];
    button.addEventListener("click", () => {
      window.requestAnimationFrame = cb => queued.push(cb);
      document.addEventListener("click", () => { window.requestAnimationFrame = raf; }, {once: true});
      w.releaseNavFrame = () => queued.splice(0).forEach(cb => cb(performance.now()));
    }, {capture: true, once: true});
  });
  await page.keyboard.press("Enter");
  await expect(last).toHaveAttribute("aria-current", "step");
  const skip = page.locator(".skip-button");
  await skip.focus();
  await skip.evaluate(() => (window as typeof window & { releaseNavFrame: () => void }).releaseNavFrame());
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#practice-result")).toBeFocused();
});
