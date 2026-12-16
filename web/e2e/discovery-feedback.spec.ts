import { expect, test } from "@playwright/test";

test("jump to a matching exam or the empty state without starting a quiz", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const clicks: string[] = [];
  page.on("request", req => {
    if (req.url().endsWith("/api/exams/click")) clicks.push(req.url());
  });
  for (const [path, query] of [["/", "ㅈㅂㅊㄹㄱㅅ"], ["/en", "SPSV taxi"]]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".exam-card").first()).toBeInViewport({ ratio: 1 });
    const search = page.getByRole("searchbox");
    await search.fill(query);
    await search.dispatchEvent("keydown", { key: "Enter", isComposing: true });
    await expect(search).toBeFocused();
    if (path === "/en") {
      await expect(page.locator(".results-line [role=status]")).toHaveText("1 exam");
      await search.press("Enter");
    } else {
      await page.locator(".search-action").click();
    }
    await expect(page.locator(".exam-card a").first()).toBeFocused();
    await expect(page.locator(".exam-card a").first()).toBeInViewport({ ratio: 1 });
    await search.fill("unmatched-query-9876");
    await search.press("Enter");
    await expect(page.locator(".empty-state h3")).toBeFocused();
    await page.locator(".empty-state button").click();
    await expect(search).toBeFocused();
    await expect(search).toHaveValue("");
  }
  expect(clicks).toHaveLength(0);
});

for (const width of [320, 390, 1280]) {
  test(`answer and next prompt stay in view on a long question at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 640 });
    if (width !== 390) await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/en/ireland-spsv-industry-knowledge");
    await expect(page.locator("html")).toHaveAttribute("data-theme", width === 390 ? "light" : "dark");
    await page.locator(".choice").first().click();
    if (width === 1280) await page.keyboard.press("Enter");
    else await page.locator(".practice-primary").click();
    await expect(page.locator(".answer-feedback")).toBeVisible();
    await expect.poll(() => page.evaluate(() => {
      const answer = document.querySelector(".answer-region")!.getBoundingClientRect();
      const action = document.querySelector(".practice-primary")!.getBoundingClientRect();
      return answer.top >= 0 && answer.bottom <= action.top && action.bottom <= window.innerHeight;
    })).toBe(true);
    await page.locator(".practice-primary").click();
    const prompt = page.locator("#question-content");
    await expect(prompt).toBeFocused();
    await expect(prompt).toBeInViewport({ ratio: 1 });
  });
}
