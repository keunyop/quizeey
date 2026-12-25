import { satTableAnchor, satTableChecks, satTableSource } from '@/lib/sat-table-checks';

export function SatTableChecks() {
  return <section id={satTableAnchor} aria-labelledby="sat-table-heading" className="sat-table-drill">
    <h2 id="sat-table-heading">SAT Math: conditional probability from two-way tables</h2>
    <p>Work out each answer before opening the explanation. The condition tells you which group to count. These original self-checks are not scored or saved.</p>
    {satTableChecks.map((item, index) => <section key={item.id} aria-labelledby={'sat-table-' + item.id}>
      <h3 id={'sat-table-' + item.id}>{index + 1}. {item.title}</h3>
      <table>
        <caption>{item.caption}</caption>
        <thead><tr>{item.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
        <tbody>{item.rows.map(([name, left, right]) => <tr key={name}><th scope="row">{name}</th><td>{left}</td><td>{right}</td></tr>)}</tbody>
      </table>
      <p>{item.prompt}</p>
      <details><summary>Show answer for question {index + 1}</summary><p><strong>{item.answer}.</strong> {item.reason}</p></details>
    </section>)}
    <p>Exam scope: <a href={satTableSource}>College Board’s Problem-Solving and Data Analysis skills</a>. These are independent practice items, not official SAT questions.</p>
  </section>;
}
