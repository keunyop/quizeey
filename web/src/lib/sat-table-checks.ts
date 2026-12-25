// These original, unscored practice tables are separate from versioned question banks.
export const satTableAnchor = 'sat-conditional-probability';
export const satTableSource = 'https://satsuite.collegeboard.org/sat/whats-on-the-test/math/types/problem-solving';
export const satTableChecks = [
  {
    id: 'greenhouse', title: 'Filter the rows', caption: 'Seed trays by greenhouse and result',
    headers: ['Greenhouse', 'Sprouted', 'Not sprouted'],
    rows: [['North', 18, 6], ['South', 10, 10]],
    prompt: 'A tray is chosen at random from the North greenhouse. What is the probability that it sprouted? Give your answer as a fraction.',
    answer: '3/4', reason: 'The choice is from the North row: 18 of its 24 trays sprouted, so 18/24 = 3/4. Including South trays in the denominator would answer a question about both greenhouses.',
  },
  {
    id: 'arrivals', title: 'Filter the columns', caption: 'Audience arrivals by travel mode and performance',
    headers: ['Travel mode', 'Matinee', 'Evening'],
    rows: [['Walk', 16, 8], ['Bike', 12, 20]],
    prompt: 'One of the evening arrivals is selected at random. What is the probability that this person arrived by bike? Give your answer as a fraction.',
    answer: '5/7', reason: 'There are 8 + 20 = 28 evening arrivals, of whom 20 biked: 20/28 = 5/7. Dividing 20 by the 32 bike arrivals would reverse the condition and give the chance of attending in the evening among people who biked.',
  },
  {
    id: 'carts', title: 'Recover a missing total', caption: 'Cart inspections by size and outcome',
    headers: ['Cart size', 'Kept', 'Replaced'],
    rows: [['Small', 15, 5], ['Large', 12, '?']],
    prompt: 'Two thirds of the replaced carts were large. How many carts were replaced in total?',
    answer: '15 carts', reason: 'Small carts were the other third of the replaced group. Since 5 small carts were replaced, the whole group has 3 × 5 = 15 carts. The missing cell is 10 large carts, not the requested total.',
  },
] as const;
