export const gedMeanAnchor = 'ged-mean-practice';

const items = [
  {
    title: 'Seedling trays',
    prompt: 'Five trays of seedlings have a mean of 18 seedlings per tray. Four trays contain 14, 16, 19, and 21 seedlings. How many seedlings are in the fifth tray?',
    answer: '20 seedlings.',
    explanation: 'The five trays together hold 5 × 18 = 90 seedlings. The four known trays hold 14 + 16 + 19 + 21 = 70. That leaves 90 − 70 = 20 in the fifth tray. The mean describes the whole group; the missing count need not equal 18.',
  },
  {
    title: 'Repair orders',
    prompt: 'A repair counter tracked the number of items in each of ten orders. Two orders had 1 item each, five had 2 items each, and three had 4 items each. What was the mean number of items per order?',
    answer: '2.4 items per order.',
    explanation: 'Count each order: (2 × 1) + (5 × 2) + (3 × 4) = 24 items. Divide by the ten orders: 24/10 = 12/5 = 2.4. Averaging just 1, 2, and 4 would give equal weight to groups of different sizes. The average can be fractional even though each order holds whole items.',
  },
  {
    title: 'Gallery visits',
    prompt: 'On Saturday, 6 visitors spent an average of 35 minutes in a gallery. On Sunday, 4 different visitors spent an average of 20 minutes. What was the mean visit length across all ten visitors, in minutes?',
    answer: '29 minutes.',
    explanation: 'Saturday accounts for 6 × 35 = 210 visitor-minutes; Sunday accounts for 4 × 20 = 80. Divide the combined time by the combined number of visits: (210 + 80) ÷ 10 = 29. Averaging 35 and 20 would give each day equal weight rather than each visitor.',
  },
] as const;

export function GedMeanChecks() {
  return <section id={gedMeanAnchor} aria-labelledby="ged-mean-title" className="ged-mean-checks">
    <h2 id="ged-mean-title">U.S. GED Math: mean and weighted average</h2>
    <p>Try each original question on paper or in your head. Then open its solution to check your reasoning. These self-checks are not scored or saved.</p>
    {items.map((item, i) => <section key={item.title} aria-labelledby={'ged-mean-item-' + i}>
      <h3 id={'ged-mean-item-' + i}>{i + 1}. {item.title}</h3>
      <p>{item.prompt}</p>
      <details><summary>Show solution {i + 1}</summary>
        <p><strong>{item.answer}</strong> {item.explanation}</p>
      </details>
    </section>)}
    <p>Scope: <a href="https://www.ged.com/content/dam/websites/ged/resources/assessment-guide-for-educators-math.pdf#page=8">GED Mathematical Reasoning educator guide, Q.7.a</a>. These are not official GED test items.</p>
    <p>For separate practice with ratios and percentages, <a href="/en/ged-math?verNbr=202612&amp;count=5" data-google-vignette="false">try the scored GED Math set</a>.</p>
  </section>;
}
