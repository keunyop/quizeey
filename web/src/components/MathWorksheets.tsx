import { mathSets } from '@/lib/math-practice';
import { SubmissionDialog } from './SubmissionDialog';
import { PrintWorksheet } from './PrintWorksheet';

export function MathWorksheets() {
  return <section aria-labelledby="worksheets-title" className="worksheets">
    <h2 id="worksheets-title">Printable math worksheets</h2>
    <p>Print the first five questions for free. A separate answer key includes the calculations and explains each wrong choice.</p>
    <div className="worksheet-options">
      {mathSets.map(set => <PrintWorksheet name={set.name} key={set.id}>
        <h2>Quizeey · {set.name}</h2>
        <p>Ratios, rates and percentages · Independent practice</p>
        <ol>{set.questions.slice(0, 5).map((item, index) => {
          const rotation = (Number(set.id) + index) % 4;
          return <li key={item.prompt}>{item.prompt}
            <div>{item.choices.map((_, position) =>
              <span key={position}>{'ABCD'[position]}. {item.choices[(position + rotation) % 4]}</span>)}</div>
          </li>;
        })}</ol>
        <h2 className="worksheet-key">{set.name} · Answer key</h2>
        <ol>{set.questions.slice(0, 5).map(item => <li key={item.prompt}>
          <strong>{item.choices[0]}</strong> — {item.explanation}
        </li>)}</ol>
      </PrintWorksheet>)}
    </div>
    <h3>For schools and tutoring centers</h3>
    <p>Need your school’s name on a 20-question worksheet and a separate teacher key? Ask about a paid classroom license. All online questions stay free.</p>
    <SubmissionDialog locale="en" classroom />
  </section>;
}
