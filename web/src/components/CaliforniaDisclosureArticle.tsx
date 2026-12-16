import { californiaDisclosurePost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function CaliforniaDisclosureArticle() {
  return <>
    <p className={styles.lead}>In a California home sale covered by the disclosure law, the seller uses the <strong>Real Estate Transfer Disclosure Statement (TDS)</strong> to tell the buyer what they know about the condition of the property.</p>
    <p><ExamLink href={californiaDisclosurePost.practicePath}>Try the seller disclosure practice question</ExamLink></p>
    <section>
      <h2>A window that leaks only in heavy rain</h2>
      <p>Suppose a seller has twice found a puddle under the dining room window after a storm. The room looks dry when the buyer visits. The seller knows when and where the water appeared but has never had anyone investigate the cause.</p>
      <p>Read the seller’s section of the TDS. It asks about known significant defects, including problems with windows. The seller can describe the two leaks and when they happened. The observations give the buyer something specific to investigate. A claim that the window frame needs replacing would require evidence about the cause.</p>
    </section>
    <section className={styles.quiz}>
      <h2>Change one fact</h2>
      <p>The buyer hires a home inspector to examine the window. Whose document would you read to learn what the inspector saw on the day of the inspection?</p>
      <details>
        <summary>Check your reasoning</summary>
        <p>Read the inspector’s report for the inspection findings. Read the seller’s section of the TDS for their account of the earlier leaks. A dry window on inspection day and a leak during a storm can both be accurate observations.</p>
      </details>
    </section>
    <section className={styles.sources}>
      <h2>Check the California exam sources</h2>
      <p>The California Department of Real Estate lists the TDS in its salesperson examination outline. Its disclosure booklet reproduces the form, including the seller’s questions and the separate sections for agents. This worked example is original Quizeey practice.</p>
      <p><a href="https://dre.ca.gov/examinees/SalesExamContent.html">DRE salesperson examination outline</a> · <a href="https://www.dre.ca.gov/files/pdf/re6.pdf">DRE disclosure booklet and sample TDS (PDF)</a></p>
    </section>
  </>;
}
