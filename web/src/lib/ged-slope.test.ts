import { expect, it } from 'vitest';
import { gedSlopeChecks } from './ged-slope';
import october from '@/data/practice-2026-10.json';
import november from '@/data/practice-2026-11.json';
import december from '@/data/math-2026-12.json';
it('keeps independent GED guide questions distinct and consistently keyed', () => {
  const normalized = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, '');
  const existing = new Set([...october.groups.flatMap(g => g.questions), ...november.groups.flatMap(g => g.questions), ...Object.values(december).flat()].map(q => normalized(q.prompt)));
  const expected = ['−6', '28', 'Studio A by $1'];
  for (const [i,item] of gedSlopeChecks.entries()) {
    expect(existing.has(normalized(item.stem))).toBe(false);
    existing.add(normalized(item.stem));
    expect(new Set(item.choices).size).toBe(4);
    expect(item.choices[item.answer]).toBe(expected[i]);
    expect(item.reason.length).toBeGreaterThan(80);
  }
  expect(new Set(gedSlopeChecks.map(q => q.id)).size).toBe(3);
});
