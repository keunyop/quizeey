import { expect, test } from '@playwright/test';
import { authoredQuestions } from '../src/lib/authored-practice';
import { immigrationPracticeSets } from '../src/lib/immigration-practice-data';
import { sampleQuestions } from '../src/server/sample-questions';

const residenceGuide = 'permanent-residence-citizenship-study-guide';
const germanyNewZealandGuide = 'germany-new-zealand-permanent-residence-citizenship-test';
const franceSpainGuide = 'france-spain-permanent-residence-citizenship-test';
const exams: { id: string; slug: string; search: string; guide?: string; englishSearch?: string }[] = [
  { id: '268', slug: 'canada-express-entry-reading', search: '캐나다 영주권' },
  { id: '269', slug: 'us-green-card-process', search: '미국 영주권' },
  { id: '270', slug: 'life-in-the-uk-practice', search: 'Life in the UK' },
  { id: '271', slug: 'australian-citizenship-values', search: '호주 시민권' },
  { id: '272', slug: 'us-naturalization-civics-2025', search: '귀화시험' },
  { id: '273', slug: 'germany-residence-citizenship', search: '독일 영주권', guide: germanyNewZealandGuide },
  { id: '274', slug: 'new-zealand-residence-citizenship', search: '뉴질랜드 영주권', guide: germanyNewZealandGuide },
  { id: '275', slug: 'france-residence-citizenship', search: '프랑스 영주권', englishSearch: 'examen civique', guide: franceSpainGuide },
  { id: '276', slug: 'spain-residence-citizenship', search: '스페인 영주권', englishSearch: 'CCSE', guide: franceSpainGuide },
];

for (const exam of exams) {
  for (const locale of ['ko', 'en'] as const) {
    test(`${locale} discovery to first graded ${exam.slug} answer and official reference`, async ({ page }) => {
      const en = locale === 'en';
      const path = (en ? '/en' : '') + '/immigration-practice/' + exam.slug;
      const prefix = en ? '/en' : '';
      if (!en) {
        await page.goto('/');
        await page.getByRole('searchbox').fill(exam.search);
        await expect(page.locator(`.exam-list a[href="${path}"]`)).toBeVisible();
      }
      if (en && exam.englishSearch) {
        await page.goto('/en');
        await page.getByRole('searchbox').fill(exam.englishSearch);
        await expect(page.locator(`.exam-list a[href="${path}"]`)).toBeVisible();
      }
      if (en || exam.guide) {
        const guide = prefix + '/blog/' + (exam.guide ?? residenceGuide);
        await page.goto(prefix + '/blog');
        await page.locator(`a[href="${guide}"]`).first().click();
        if (exam.guide) {
          const alternateGuide = (en ? '' : '/en') + '/blog/' + exam.guide;
          await expect(page.locator(`article a[href="${alternateGuide}"]`)).toHaveAttribute('hreflang', en ? 'ko' : 'en');
        }
        await page.locator(`article a[href="${path}"]`).first().click();
      } else {
        await page.locator(`.exam-list a[href="${path}"]`).click();
      }
      const guidePath = prefix + '/blog/' + (exam.guide ?? residenceGuide);
      const guideLink = page.getByRole('region', { name: en ? 'About this practice' : '연습 안내' })
        .locator(`a[href="${guidePath}"]`);
      await expect(guideLink).toHaveAttribute('href', guidePath);
      const setPath = path + '?verNbr=202612';
      await page.getByRole('navigation', { name: en ? 'Monthly practice sets' : '월별 연습문제' })
        .locator(`a[href="${setPath}"]`).click();
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(guideLink).toHaveAttribute('href', guidePath);
      const questions = authoredQuestions(exam.id, locale, 202612);
      await expect(page.getByRole('progressbar')).toHaveAttribute('max', '20');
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

      await page.locator('.practice-outline summary').click();
      const outlines = page.locator('.practice-outline li a');
      await expect(outlines).toHaveCount(20);
      await outlines.last().click();
      await expect(page).toHaveURL(setPath.replace('?', `?questId=${questions[19].id}&`));
      const finalQuestion = immigrationPracticeSets.find(set => set.slug === exam.slug)!.questions[19];
      await expect(prompt).toContainText(finalQuestion.prompt[locale]);
      const finalAnswer = questions[19].choices.find(choice => choice.correct)!;
      await page.locator(`input[value="${finalAnswer.id}"]`).check();
      await page.getByRole('button', { name: en ? 'Check answer' : '정답 확인', exact: true }).click();
      await expect(page.locator('.answer-feedback')).toHaveText(en ? 'Correct.' : '정답입니다.');
      await expect(page.locator('.explanation-region .reference a').first()).toHaveAttribute('href', finalQuestion.sourceUrl);
    });
  }
}

for (const version of [0, 202612]) {
  test(`resumes a saved five-question practice in expanded immigration set ${version}`, async ({ page, context }) => {
    const examId = '268';
    const seed = '1234a012-abcd-4def-8e90-a0e571ca54eb';
    const questions = authoredQuestions(examId, 'ko', 202612);
    const oldQuestions = version ? questions.slice(0, 5) : sampleQuestions(questions.slice(0, 5), 5, seed);
    const first = oldQuestions[0];
    await context.addCookies([{
      name: `quizeey_session_ko_${examId}_${version}`, value: `${seed}.20`, url: 'http://127.0.0.1:3100',
    }]);
    const path = `/immigration-practice/canada-express-entry-reading?verNbr=${version}`;
    await page.goto(path);
    await page.locator(`input[value="${first.choices.find(choice => choice.correct)!.id}"]`).check();
    await page.getByRole('button', { name: '정답 확인', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
    await page.evaluate(({ examId, version, oldIds }) => {
      const prefix = `quizeey:progress:v${version ? '1' : '2'}:ko:${examId}:`;
      const key = Object.keys(localStorage).find(name => name.startsWith(prefix))!;
      const progress = JSON.parse(localStorage.getItem(key)!);
      const originalKey = version ? key.replace(/:(?:202612,)*202612:all$/, `:${Array(5).fill(202612).join(',')}:all`) : key;
      progress.ids = oldIds;
      progress.bookmarks = [oldIds[0]];
      localStorage.removeItem(key);
      localStorage.setItem(originalKey, JSON.stringify(progress));
    }, { examId, version, oldIds: oldQuestions.map(question => question.id) });
    await page.reload();
    await page.getByRole('button', { name: '이어서 풀기', exact: true }).click();
    await expect(page.locator('.answer-feedback')).toHaveText('정답입니다.');
    await expect(page.getByRole('button', { name: '북마크 해제', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('progressbar')).toHaveAttribute('max', '20');
    await page.getByRole('button', { name: '다음', exact: true }).click();
    await expect(page.getByRole('radio').first()).toHaveAttribute('name', `answer-${oldQuestions[1].id}`);
  });
}
