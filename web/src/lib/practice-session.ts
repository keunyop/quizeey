import type { Locale } from './contracts';

export const maxPracticeCount = 100;
export type SessionSettings = { seed: string; count: number; expandedPool?: boolean };
export function sessionCookie(locale: Locale, examId: string, version: number) {
  return `quizeey_session_${locale}_${examId}_${version}`;
}
export function lastSetCookie(locale: Locale, examId: string) {
  return `quizeey_last_set_${locale}_${examId}`;
}
export function readLastSet(raw?: string) {
  return raw && /^(0|[1-9]\d{0,8})$/.test(raw) ? Number(raw) : 0;
}
export function hasExpandedCookingPool(locale: string, examId: string) {
  return locale === 'ko' && ['262', '263', '264', '265'].includes(examId);
}
// An unmarked seed must keep its original question order on every resume.
function poolTag(name: string) {
  const match = /^quizeey_session_(ko|en)_(\d+)_0$/.exec(name);
  if (!match) return;
  const [, locale, examId] = match;
  if (hasExpandedCookingPool(locale, examId)) return 'cook60';
  if (locale === 'en' && ['243', '244', '245'].includes(examId)) return 'dec';
}
export function readSessionSettings(name: string, raw: string | undefined): SessionSettings | undefined {
  if (!raw) return;
  const [seed, count, pool] = raw.split('.');
  if (seed === 'legacy' && count === '20') return { seed, count: 20 };
  if (/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(seed) && /^[1-9]\d{0,2}$/.test(count) && Number(count) <= maxPracticeCount) {
    return { seed, count: Number(count), ...(pool && pool === poolTag(name) ? { expandedPool: true } : {}) };
  }
}
export function saveSessionSettings(name: string, settings: SessionSettings) {
  try {
    const attributes = `; Path=/; Max-Age=7776000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    const tag = settings.expandedPool && settings.seed !== 'legacy' && poolTag(name);
    document.cookie = `${name}=${settings.seed}.${settings.count}${tag ? '.' + tag : ''}${attributes}`;
    const match = /^quizeey_session_(ko|en)_(\d+)_(\d+)$/.exec(name);
    if (match) document.cookie = `${lastSetCookie(match[1] as Locale, match[2])}=${match[3]}${attributes}`;
  } catch { /* Practice remains usable without browser persistence. */ }
}
