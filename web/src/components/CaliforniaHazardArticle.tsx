import { californiaDisclosurePost, californiaHazardPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function CaliforniaHazardArticle() {
  return <>
    <p className={styles.lead}>A seller says the garage floods every winter. The flood zone box says “No.” Can both statements be true?</p>
    <p><ExamLink href={californiaHazardPost.practicePath}>Try a free natural hazard disclosure question</ExamLink></p>
    <section>
      <h2>Which California seller disclosure form answers the question?</h2>
      <p>Assume a California home sale where the parties use both standard forms. Both forms ask about flooding. Look at what the buyer wants to know.</p>
      <ul className={styles.studySteps}>
        <li><strong>What has the seller observed?</strong>
          <p>The seller’s section of the Transfer Disclosure Statement (TDS) asks about known problems with flooding, drainage or grading. Water backing up through the garage drain belongs in that discussion.</p>
        </li>
        <li><strong>Where is the property on the map?</strong>
          <p>The Natural Hazard Disclosure Statement (NHD) asks whether the property lies in certain designated areas. One entry covers FEMA’s Special Flood Hazard Area. A separate entry covers potential flooding from a dam failure.</p>
        </li>
      </ul>
    </section>
    <section className={styles.quiz}>
      <h2>Case 1. A wet garage outside the zone</h2>
      <p>After heavy rain, water comes up through the drain. The seller has photographs from three winters. The NHD shows “No” for the FEMA Special Flood Hazard Area. Does that answer contradict the photographs?</p>
      <details>
        <summary>Check the garage case</summary>
        <p><strong>Both statements can be true.</strong> The photographs show water in the garage. The checked box describes a boundary on a map. A property outside that boundary can still have a drainage problem. The buyer can read the seller’s account in the TDS and investigate the cause separately.</p>
      </details>
      <p><ExamLink href={californiaDisclosurePost.practicePath}>Check your understanding of the TDS</ExamLink></p>
    </section>
    <section className={styles.quiz}>
      <h2>Case 2. A dry garage inside the zone</h2>
      <p>Across town, another seller has lived in a house for eight years and has never seen water in the garage. The NHD shows “Yes” for the same FEMA entry. Which fact answers a question about the property’s flood zone?</p>
      <details>
        <summary>Check the map case</summary>
        <p><strong>Use the FEMA entry on the NHD.</strong> Eight dry years describe the seller’s experience. They cannot establish where the boundary runs. The “Yes” tells you the property is in the designated area. It cannot tell you whether this garage has ever flooded.</p>
      </details>
    </section>
    <section className={styles.cta}>
      <h2>Ready for another question?</h2>
      <ExamLink href="/en/california-real-estate-salesperson?verNbr=202610">Practice California real estate</ExamLink>
      <p>Or compare <a href={californiaDisclosurePost.path}>the TDS and a home inspection report</a>.</p>
    </section>
    <section className={styles.sources}>
      <h2>Check the forms</h2>
      <p>These original study cases cover two topics on the <a href="https://www.dre.ca.gov/Examinees/SalesExamContent.html">California salesperson exam outline</a>. See item C.8 in the seller’s section of the <a href="https://www.dre.ca.gov/files/pdf/re6.pdf#page=12">DRE sample TDS</a> and the first two entries on the <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&amp;sectionNum=1103.2">Natural Hazard Disclosure Statement in Civil Code § 1103.2</a>.</p>
    </section>
  </>;
}
