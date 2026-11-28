import { expect, test } from "@playwright/test";
import { authoredCatalog, authoredQuestions } from "../src/lib/authored-practice";

const ids = ["181", "238", "239", "168", "240", "241", "242"];

test("Ontario G1 search landing links to all 30 questions and grades the first answer", async ({ page, request }) => {
  const path = "/en/ontario-g1";
  const practicePath = `${path}?verNbr=202610&count=30`;
  const response = await request.get(path);
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain(`href="${path}?verNbr=202610&amp;count=30"`);
  const description = "Practise for the Ontario G1 knowledge test with 30 free questions and explanations on road signs, rules of the road and G1 licence restrictions. Set 2026-10.";
  expect(html).toContain(description);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  await page.getByRole("searchbox").fill("G1 Ontario");
  await page.locator(`.exam-list a[href="${path}"]`).click();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
  const practiceLink = page.getByRole("link", { name: "Practise all 30 Ontario G1 questions" });
  await expect(practiceLink).toHaveAttribute("href", practicePath);
  await expect(practiceLink).toHaveAttribute("data-google-vignette", "false");
  await expect(page.getByRole("progressbar", { name: "Practice progress" })).toHaveAttribute("max", "20");
  await expect(practiceLink).toBeInViewport();
  await practiceLink.focus();
  await practiceLink.press("Enter");
  await expect(page).toHaveURL(practicePath);
  await expect(practiceLink).toHaveCount(0);
  await expect(page.getByRole("progressbar", { name: "Practice progress" })).toHaveAttribute("max", "30");

  const prompt = await page.locator(".question-prompt").innerHTML();
  const question = authoredQuestions("250", "en").find(item => item.text === prompt);
  expect(question, prompt).toBeDefined();
  await page.locator(`input[value="${question!.choices.find(choice => choice.correct)!.id}"]`).check();
  await page.getByRole("button", { name: "Check answer", exact: true }).click();
  await expect(page.getByText("Correct.", { exact: true })).toBeVisible();
  const explanation = page.locator(".explanation-region .learning-content").first();
  await expect.poll(() => explanation.innerHTML()).toBe(question!.explanation);
});

test("global and Canadian exams have the requested catalog visibility and resolve new page-boundary IDs", async ({ request }) => {
  for (const languageCd of ["kr", "en"]) {
    const response = await request.post("/tests", { data: { languageCd } });
    expect(response.status()).toBe(200);
    const exams: { testId: number; url: string }[] = await response.json();
    for (const id of ids) {
      const exam = authoredCatalog.find(exam => exam.id === id)!;
      const visible = languageCd === "en" || exam.locale === "all";
      expect(exams.filter(entry => entry.testId === Number(id))).toHaveLength(visible ? 1 : 0);
    }
  }
  for (const id of ids) {
    const versions = await request.post("/versions", { data: { testId: id } });
    expect((await versions.json()).filter((set: { verNbr: number }) => set.verNbr === 202610)).toEqual([{ verId: 8_100_000_000 + Number(id), verNm: "2026-10", verNbr: 202610 }]);
    const questions = authoredQuestions(id, "en");
    for (const index of [3, 19, 20, questions.length - 1]) {
      const question = questions[index];
      const response = await request.post("/question", { data: { testId: id, questId: question.id, verNbr: 202610 } });
      expect(response.status()).toBe(200);
      expect(await response.json()).toMatchObject({ testId: Number(id), questNbr: index + 1, questTxt: question.text, explanation: question.explanation });
    }
  }
  for (const slug of ["foodsafe-level-1", "llqp"]) expect((await request.get(`/${slug}`)).status()).toBe(404);
});

test("new exams are searchable in the correct home catalogs", async ({ page }) => {
  for (const locale of ["ko", "en"]) {
    await page.goto(locale === "en" ? "/en" : "/");
    if (locale === 'en') await page.getByLabel('Include retired exam archives').check();
    for (const id of ids) {
      const exam = authoredCatalog.find(exam => exam.id === id)!;
      await page.getByRole("searchbox").fill(exam.name);
      const visible = locale === "en" || exam.locale === "all";
      await expect(page.locator(`.exam-list a[href="${locale === "en" ? "/en" : ""}/${exam.slug}"]`)).toHaveCount(visible ? 1 : 0);
    }
  }
});

test("English questions support grading and resume in both interfaces and on the second page", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  for (const id of ids) {
    const exam = authoredCatalog.find(exam => exam.id === id)!;
    for (const locale of exam.locale === "all" ? ["ko", "en"] : ["en"]) {
      const path = `${locale === "en" ? "/en" : ""}/${exam.slug}`;
      const question = authoredQuestions(id, locale as "ko" | "en")[20];
      await page.goto(`${path}?verNbr=202610&page=2`);
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator(".question-prompt")).toHaveText(question.text.replace(/<[^>]*>/g, ""));
      await page.locator(`input[value="${question.choices.find(choice => choice.correct)!.id}"]`).check();
      await page.getByRole("button", { name: locale === "ko" ? "정답 확인" : "Check answer", exact: true }).click();
      await expect(page.getByText(locale === "ko" ? "정답입니다." : "Correct.", { exact: true })).toBeVisible();
      await expect(page.locator(".explanation-region .learning-content").first()).toHaveText(question.explanation!.replace(/<[^>]*>/g, ""));
      await page.reload(); await page.getByRole("button", { name: /^(이어서 풀기|Continue)$/ }).click();
      await expect(page.getByText(locale === "ko" ? "정답입니다." : "Correct.", { exact: true })).toBeVisible();
      const last = authoredQuestions(id, locale as "ko" | "en").at(-1)!;
      await page.goto(`${path}?questId=${last.id}&verNbr=202610`);
      await expect(page.locator(".question-prompt")).toHaveText(last.text.replace(/<[^>]*>/g, ""));
    }
  }
  expect(errors).toEqual([]);
});
