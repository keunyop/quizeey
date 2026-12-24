// Original U.S. GED Mathematical Reasoning self-checks. This guide is separate
// from versioned practice sessions, so their IDs, order and saved progress stay stable.
export const gedSlopeAnchor = 'ged-slope-checks';
export const gedSlopeSource = 'https://www.ged.com/content/dam/websites/ged/resources/assessment-guide-for-educators-math.pdf';
export const gedSlopeChecks = [
  {
    id: 'panels', skill: 'Signed rate',
    stem: 'A theatre crew paints panels at a constant rate. At hour 2 there are 46 unpainted panels; at hour 5 there are 28. What is the signed rate of change in the number of unpainted panels, in panels per hour?',
    choices: ['−18', '−6', '6', '14'], answer: 1,
    reason: 'The number left falls by 18 over 3 hours: (28 − 46) ÷ (5 − 2) = −6 panels per hour. The value −18 is the total change. Positive 6 describes how fast panels are painted, not the change in panels left. Dividing 28 by 2 uses an ending count instead of a change.',
  },
  {
    id: 'printing', skill: 'Starting value',
    stem: 'A press prints the same number of labels each minute. Its counter already showed a nonzero number when timing began. At minute 4 the counter reads 76; at minute 9 it reads 136. What was the reading at minute 0?',
    choices: ['12', '19', '28', '60'], answer: 2,
    reason: 'The counter rises by 60 in 5 minutes, so the rate is 12 labels per minute. Count back 4 minutes: 76 − 4 × 12 = 28. The value 60 is the change between readings; 12 is a rate, not a reading. Dividing 76 by 4 to get 19 ignores the starting count.',
  },
  {
    id: 'studios', skill: 'Compare rates',
    stem: 'Two studios charge a fixed setup fee plus a constant fee per session. Studio A charges C = 24 + 7s dollars for s sessions. Studio B charges $45 for 3 sessions and $69 for 7 sessions. Which studio has the greater per-session fee, and by how much?',
    choices: ['Studio B by $3', 'The fees are equal', 'Studio B by $1', 'Studio A by $1'], answer: 3,
    reason: 'Four extra sessions at B cost $24, so B charges $6 per session. The coefficient of s gives A’s rate, $7. A is higher by $1. The two fees are not equal, and neither option naming B matches the direction of the difference. Compare changes, not total prices.',
  },
] as const;
