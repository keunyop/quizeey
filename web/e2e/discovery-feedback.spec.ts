import { expect, test } from "@playwright/test";

test("Korean mobile search keeps the exam identity and reaches a graded question with study terms", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  const search = page.getByRole("searchbox");
  const result = page.locator(".exam-list .exam-card a");
  await search.fill("양식조리기능사 필기 기출문제");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href", "/craftsman-cook-western-food");
  await expect(result).toContainText("연습문제 풀기");
  await search.fill("한식조리기능사 필기");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href", "/craftsman-cook-korean-food");
  await search.fill("SQLD 기출문제 CBT");
  await expect(result).toHaveCount(1);
  await expect(result).toHaveAttribute("href", "/sqlp-developer");
  await search.press("Enter");
  await expect(result).toBeFocused();
  await result.press("Enter");
  await expect(page).toHaveURL("/sqlp-developer");
  await page.locator(".choice input").first().check();
  await page.getByRole("button", { name: "정답 확인", exact: true }).click();
  await expect(page.locator(".answer-feedback")).toBeVisible();
});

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
