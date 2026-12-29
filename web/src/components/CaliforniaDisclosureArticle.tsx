import { californiaDisclosurePost, californiaHazardPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function CaliforniaDisclosureArticle() {
  return <>
    <p className={styles.lead}><strong>TDS means Transfer Disclosure Statement.</strong> In a covered California home sale, the seller uses this form to tell the buyer about known property conditions.</p>
    <p><ExamLink href={californiaDisclosurePost.practicePath}>Try the seller disclosure practice question</ExamLink></p>
    <section>
      <h2>Seller disclosure form or home inspection report?</h2>
      <p>When an exam question mentions a property condition report, look for who supplied the information and when they observed the problem.</p>
      <ul>
        <li><strong>Seller’s section of the TDS.</strong> The seller describes what they know about the home, including past problems that may be hard to see today.</li>
        <li><strong>Home inspection report.</strong> An inspector records findings from an inspection. The TDS has separate sections for agents and leaves room for the buyer to arrange an independent inspection.</li>
      </ul>
    </section>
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
    <p>What if a garage floods outside a mapped flood zone? <a href={californiaHazardPost.path}>Compare the TDS and the Natural Hazard Disclosure Statement</a>.</p>
    <section className={styles.sources}>
      <h2>Check the California exam sources</h2>
      <p>The California Department of Real Estate lists the TDS in its salesperson examination outline. Its disclosure booklet reproduces the form, including the seller’s questions and the separate sections for agents. This worked example is original Quizeey practice.</p>
      <p><a href="https://dre.ca.gov/examinees/SalesExamContent.html">DRE salesperson examination outline</a> · <a href="https://www.dre.ca.gov/files/pdf/re6.pdf">DRE disclosure booklet and sample TDS (PDF)</a> · <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&amp;sectionNum=1102.6.">California Civil Code § 1102.6</a></p>
      <p><ExamLink href="/en/california-real-estate-salesperson">Continue with California real estate salesperson practice</ExamLink></p>
    </section>
  </>;
}
