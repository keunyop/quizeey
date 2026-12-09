import { expect, test } from '@playwright/test';
import { authoredQuestions } from '../src/lib/authored-practice';
import { immigrationPracticeSets } from '../src/lib/immigration-practice-data';

const exams = [
  { id: '268', slug: 'canada-express-entry-reading', search: '캐나다 영주권' },
  { id: '269', slug: 'us-green-card-process', search: '미국 영주권' },
  { id: '270', slug: 'life-in-the-uk-practice', search: 'Life in the UK' },
  { id: '271', slug: 'australian-citizenship-values', search: '호주 시민권' },
  { id: '272', slug: 'us-naturalization-civics-2025', search: '귀화시험' },
];

for (const exam of exams) {
  for (const locale of ['ko', 'en'] as const) {
    test(`${locale} discovery to first graded ${exam.slug} answer and official reference`, async ({ page }) => {
      const en = locale === 'en';
      const path = (en ? '/en' : '') + '/immigration-practice/' + exam.slug;
      if (en) {
        const guide = '/en/blog/permanent-residence-citizenship-study-guide';
        await page.goto('/en/blog');
        await page.locator(`a[href="${guide}"]`).first().click();
        await page.locator(`article a[href="${path}"]`).first().click();
      } else {
        await page.goto('/');
        await page.getByRole('searchbox').fill(exam.search);
        await page.locator(`.exam-list a[href="${path}"]`).click();
      }
      const setPath = path + '?verNbr=202612';
      await page.getByRole('navigation', { name: en ? 'Monthly practice sets' : '월별 연습문제' })
        .locator(`a[href="${setPath}"]`).click();
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      const questions = authoredQuestions(exam.id, locale, 202612);
      const radioName = await page.getByRole('radio').first().getAttribute('name');
      const index = questions.findIndex(q => radioName === 'answer-' + q.id);
      expect(index).toBeGreaterThanOrEqual(0);
      const raw = immigrationPracticeSets.find(set => set.slug === exam.slug)!.questions[index];
      const prompt = page.locator('.question-prompt');
      await expect(prompt).toContainText(raw.prompt[locale]);
      if (raw.passage) await expect(prompt).toContainText(raw.passage);
      const answer = questions[index].choices.find(choice => choice.correct)!;
      await page.locator(`input[value="${answer.id}"]`).check();
      await page.getByRole('button', { name: en ? 'Check answer' : '정답 확인', exact: true }).click();
      await expect(page.getByText(en ? 'Correct.' : '정답입니다.', { exact: true })).toBeVisible();
      await expect(page.locator('.explanation-region .learning-content').first())
        .toContainText(raw.explanations[raw.answerIndex][locale]);
      await expect(page.locator('.explanation-region .reference a').first()).toHaveAttribute('href', raw.sourceUrl);
    });
  }
}
