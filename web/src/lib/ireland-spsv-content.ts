import setA from '@/data/ireland-spsv-set-a.json' with { type: 'json' };
import setB from '@/data/ireland-spsv-set-b.json' with { type: 'json' };
import type { Locale } from './contracts';
import type { Question } from './quiz';
import { irelandSpsvExamId, irelandSpsvForm, irelandSpsvForms, irelandSpsvQuestionCount, irelandSpsvQuestionId } from './ireland-spsv';

export type IrelandSpsvItem = {
  id: string;
  topic: string;
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
  explanations: string[];
  source: string;
  sourceSection: string;
};

const forms: Record<number, readonly IrelandSpsvItem[]> = {
  [irelandSpsvForms[0].version]: setA,
  [irelandSpsvForms[1].version]: setB,
};
const scope = 'Independent practice for Ireland’s Industry Knowledge module only. The separate county Area Knowledge module is not included.';
function escape(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
export function irelandSpsvQuestions(locale: Locale, version: number): Question[] {
  const form = irelandSpsvForm(version);
  if (locale !== 'en' || !form) return [];
  return (forms[version] ?? []).map((item, index) => {
    const sourceUrl = new URL(item.source);
    const hostname = sourceUrl.hostname.replace(/^www\./, '');
    if (sourceUrl.protocol !== 'https:' || !['nationaltransport.ie', 'transportforireland.ie'].includes(hostname)) {
      throw new Error('Ireland SPSV source must be on the official NTA or Transport for Ireland website.');
    }
    const sourceName = hostname === 'nationaltransport.ie' ? 'NTA' : 'Transport for Ireland';
    return {
      id: irelandSpsvQuestionId(index, version)!, testId: irelandSpsvExamId, locale, version,
      versionName: form.label, questionNumber: index + 1, authored: true, contentLocale: 'en', preserveOrder: true,
      text: `<p>${escape(item.prompt)}</p>`,
      explanation: (item.explanation === item.explanations[item.answer] ? '' : `<p>${escape(item.explanation)}</p>`) + item.explanations.map((reason, position) =>
        `<p><strong>${escape(item.choices[position])}</strong> — ${escape(reason)}</p>`).join(''),
      reference: `<p><a href="${escape(sourceUrl.href)}" rel="noopener noreferrer">${sourceName} · ${escape(item.sourceSection)}</a></p>`,
      choices: item.choices.map((choice, position) => ({
        id: String(form.choiceBase + Number(irelandSpsvExamId) * 10_000 + index * 10 + position),
        position: position + 1, text: escape(choice), correct: position === item.answer,
      })),
    };
  });
}
export function irelandSpsvSummary(locale: Locale, version: number) {
  const form = irelandSpsvForm(version);
  const count = forms[version]?.length;
  if (locale !== 'en' || !form || !count) return undefined;
  return { count, name: form.label, version, scope, languages: ['en' as const] };
}
export function findIrelandSpsvQuestion(id: string, locale?: Locale) {
  if (!/^8[78]\d{8}$/.test(id) || locale === 'ko') return undefined;
  const numeric = Number(id);
  for (const form of irelandSpsvForms) {
    const offset = numeric - form.questionBase - Number(irelandSpsvExamId) * 1000 - 1;
    if (offset >= 0 && offset < irelandSpsvQuestionCount) return irelandSpsvQuestions('en', form.version)[offset];
  }
  return undefined;
}
