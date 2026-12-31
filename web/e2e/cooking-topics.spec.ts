import { expect, test } from '@playwright/test';
import { authoredQuestions } from '../src/lib/authored-practice';
import { cookingYieldPost, westernSaucesPost } from '../src/lib/blog';

const exams = [
  { path: '/craftsman-cook-korean-food', id: '14', title: '한식조리기능사', guide: cookingYieldPost, questions: [56, 2, 14] },
  { path: '/craftsman-cook-western-food', id: '262', title: '양식조리기능사', guide: westernSaucesPost, questions: [18, 58, 59] },
];

test('both cooking landings expose original topic questions and their matching guides without JavaScript', async ({ browser }) => {
  test.setTimeout(90_000);
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://127.0.0.1:3100' });
  try {
    const page = await context.newPage();
    for (const exam of exams) {
      const bank = authoredQuestions(exam.id, 'ko', 202611);
      await page.goto(exam.path + '?utm_source=sample');
      const topics = page.locator('#cooking-topics');
      await expect(topics).toContainText(exam.title + ' 필기');
      await expect(topics).toContainText(exam.id === '14' ? '자체 제작 연습문제' : '직접 만든 필기 연습문제');
      await expect(topics.getByRole('link', { name: exam.guide.title })).toHaveAttribute('href', exam.guide.path);
      const links = topics.locator('li a');
      await expect(links).toHaveCount(3);
      for (const [index, number] of exam.questions.entries()) {
        const question = bank[number - 1];
        expect(question.explanation).toBeTruthy();
        const href = exam.path + '?questId=' + question.id + '&verNbr=202611';
        await expect(links.nth(index)).toHaveAttribute('href', href);
        await expect(links.nth(index)).toHaveAttribute('data-google-vignette', 'false');
        await links.nth(index).click();
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(exam.title);
        await expect(page.locator('.question-prompt')).toHaveText(question.text.replace(/<[^>]+>/g, ''));
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
        await expect(topics).toHaveCount(0);
        await page.goBack();
      }
    }
    await page.goto('/craftsman-cook-japanese-food');
    await expect(page.locator('#cooking-topics,.topic-jump')).toHaveCount(0);
  } finally { await context.close(); }
});

for (const exam of exams) {
  test(exam.title + ' mobile topic result leads back to the saved session, then the next question and completion', async ({ page, context }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto(exam.path + '?verNbr=202611&count=5');
    const primary = page.locator('.practice-primary');
    const prompt = page.locator('#question-content');
    const first = await prompt.innerText();
    await page.locator('.choice input').first().check();
    await primary.click();
    await expect(primary).toHaveText('다음 문제');
    await page.getByRole('button', { name: '북마크', exact: true }).click();
    const feedback = await page.locator('.answer-feedback').innerText();
    const session = async () => (await context.cookies()).filter(c => c.name.startsWith('quizeey_session_')).map(c => [c.name, c.value]);
    const saved = await session();
    expect(saved.length).toBeGreaterThan(0);
    await page.goto(exam.path);
    await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
    await page.locator('.topic-jump').press('Enter');
    await expect(page.locator('#cooking-topics')).toBeInViewport();
    await page.locator('#cooking-topics li a').first().press('Enter');
    const target = authoredQuestions(exam.id, 'ko', 202611)[exam.questions[0] - 1];
    await page.locator('input[value="' + target.choices.find(choice => choice.correct)!.id + '"]').check();
    await primary.click();
    await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
    await expect(primary).toHaveText('결과 보기');
    await page.locator('.explanation-region').evaluate(el => el.scrollIntoView({ block: 'start' }));
    await expect(primary).toBeInViewport({ ratio: 1 });
    await expect(page.locator('.explanation-region > details > summary')).toBeInViewport();
    expect(await page.evaluate(() => {
      const action = document.querySelector('.practice-controls')!.getBoundingClientRect();
      return action.bottom <= document.querySelector('.explanation-region > details > summary')!.getBoundingClientRect().top;
    })).toBe(true);
    await primary.click();
    await expect(page.locator('#practice-result')).toBeFocused();
    await expect(page.locator('.result-score strong')).toHaveText('1');
    expect(await session()).toEqual(saved);
    const back = page.getByRole('link', { name: exam.title + ' 필기 계속 풀기' });
    await expect(back).toHaveAttribute('href', exam.path);
    await back.click();
    await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
    await expect(prompt).toHaveText(first);
    await expect(page.locator('#question-count')).toHaveValue('5');
    await expect(page.locator('.answer-feedback')).toHaveText(feedback);
    await expect(page.locator('.bookmark-button')).toHaveAttribute('aria-pressed', 'true');
    await primary.click();
    await expect(prompt).toBeFocused();
    for (let n = 2; n <= 5; n++) {
      await expect(page.locator('.question-counter strong')).toHaveText(String(n));
      await page.keyboard.press('1');
      await page.keyboard.press('Enter');
      await expect(primary).toHaveText(n === 5 ? '결과 보기' : '다음 문제');
      await primary.click();
    }
    await expect(page.locator('#practice-result')).toBeFocused();
    await expect(page.locator('.result-stats strong').last()).toHaveText('0');
    await expect(page.locator('#practice-result a[href="' + exam.path + '"]')).toHaveCount(0);
  });
}
