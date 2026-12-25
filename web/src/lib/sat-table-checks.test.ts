import { expect, it } from 'vitest';
import { satTableChecks } from './sat-table-checks';

it('keys each conditional probability to the displayed row or column and returns the requested total', () => {
  const [q1, q2, q3] = satTableChecks;
  expect(q1.answer).toBe('3/4');
  expect(q2.answer).toBe('5/7');
  expect(q3.answer).toBe('15 carts');
  expect(q1.rows[0][1] * 4).toBe(3 * (q1.rows[0][1] + q1.rows[0][2]));
  expect(q2.rows[1][2] * 7).toBe(5 * (q2.rows[0][2] + q2.rows[1][2]));
  expect(3 * q3.rows[0][2]).toBe(parseInt(q3.answer, 10));
  expect((15 - q3.rows[0][2]) * 3).toBe(15 * 2);
  expect(new Set(satTableChecks.map(q => q.id)).size).toBe(3);
});
