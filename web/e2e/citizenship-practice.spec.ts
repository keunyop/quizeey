import { expect, test } from "@playwright/test";
import { authoredQuestions } from "../src/lib/authored-practice";

import november from "../src/data/practice-2026-11.json" with { type: "json" };

const exams = [
  { id: "252", slug: "canadian-citizenship", search: "Canadian Citizenship", korean: "캐나다 시민권", source: /^https:\/\/www\.canada\.ca\// },
  { id: "266", slug: "life-in-the-uk-test", search: "Life in the UK", korean: "영국", source: /^https:\/\/(?:[\w-]+\.)*(?:gov\.uk|parliament\.uk)\// },
  { id: "267", slug: "australian-citizenship-test", search: "Australian Citizenship", korean: "호주 시민권", source: /^https:\/\/[\w.-]+\.gov\.au\// },
];

for (const exam of exams) {
  for (const locale of ["en", "ko"] as const) {
    const en = locale === "en";
    test(`${locale} catalog reaches English ${exam.slug} questions, grading and sources`, async ({ page }) => {
      const path = `${en ? "/en" : ""}/${exam.slug}`;
      await page.goto(en ? "/en" : "/");
      await page.getByRole("searchbox").fill(en ? exam.search : exam.korean);
      await page.locator(`.exam-list a[href="${path}"]`).click();
      await page.getByRole("navigation", { name: en ? "Monthly practice sets" : "월별 연습문제" }).locator(`a[href="${path}?verNbr=202611"]`).click();
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      const questions = authoredQuestions(exam.id, "en", 202611);
      expect(questions).toHaveLength(8);
      await expect(page.getByRole("progressbar", { name: en ? "Practice progress" : "학습 진행률" })).toHaveAttribute("max", "8");
      const firstChoice = await page.getByRole("radio").first().getAttribute("name");
      const index = questions.findIndex(item => `answer-${item.id}` === firstChoice);
      expect(index).toBeGreaterThanOrEqual(0);
      const question = questions[index];
      const raw = november.groups.find(group => group.examIds.includes(exam.id))!.questions[index];
      await expect(page.locator(".question-prompt")).toHaveAttribute("lang", "en");
      await expect(page.locator(".question-prompt")).toHaveText(raw.prompt);
      for (const choice of raw.choices) await expect(page.getByText(choice, { exact: true }).first()).toBeVisible();
      await page.locator(`input[value="${question.choices.find(choice => choice.correct)!.id}"]`).check();
      await page.getByRole("button", { name: en ? "Check answer" : "정답 확인", exact: true }).click();
      await expect(page.getByText(en ? "Correct." : "정답입니다.", { exact: true })).toBeVisible();
      await expect(page.locator(".explanation-region .learning-content").first()).toHaveText(raw.explanation);
      await expect(page.locator(".explanation-region .reference a").first()).toHaveAttribute("href", exam.source);
    });
  }
}

test("the English blog lists the citizenship guide and links to all three November sets without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: "http://127.0.0.1:3100" });
  try {
    const page = await context.newPage();
    const article = "/en/blog/citizenship-practice-canada-uk-australia";
    await page.goto("/en/blog");
    await page.locator(`a[href="${article}"]`).first().click();
    await expect(page).toHaveURL(article);
    for (const exam of exams) {
      await expect(page.locator(`article a[href="/en/${exam.slug}?verNbr=202611"]`).first()).toBeVisible();
    }
  } finally {
    await context.close();
  }
});

test("the Korean Canadian citizenship archive identifies its English questions as original practice", async ({ page }) => {
  await page.goto("/canadian-citizenship?verNbr=202610");
  await expect(page.locator("#version option:checked")).toHaveText("2026-10 연습문제");
  await expect(page.locator(".question-version")).toContainText("2026-10 연습문제");
  await expect(page.locator(".question-prompt")).toHaveAttribute("lang", "en");
});
