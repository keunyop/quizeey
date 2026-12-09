import catalog from '@/data/exam-catalog.json' with { type: 'json' };
import type { Locale } from "./contracts";
import { koreanCivicExams } from './korean-civic-exams';

const decemberExamIds = new Set(catalog.filter(exam => exam.firstVersion === 202612).map(exam => exam.id));

/** Format a visible set label without changing its stored name or numeric identity. */
export function versionDisplayName(name: string | undefined, number: number, locale: Locale, examId?: string) {
  const label = name || String(number);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(label)) return label;
  if ((number === 202612 && examId && decemberExamIds.has(examId)) || number === 202611 || (number === 202610 && examId && koreanCivicExams[examId])) {
    return `${label} ${locale === "ko" ? "연습문제" : "practice questions"}`;
  }
  return `${label} ${locale === "ko" ? "기출문제" : "practice questions"}`;
}
