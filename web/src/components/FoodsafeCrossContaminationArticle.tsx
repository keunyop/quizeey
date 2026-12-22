import { foodsafeCrossContaminationPost } from '@/lib/blog';
import { foodsafeTopics } from '@/lib/quick-practice';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function FoodsafeCrossContaminationArticle() {
  return <>
    <p className={styles.lead}>You open the walk-in fridge before lunch service and see a tray of raw chicken above a container of washed lettuce. Where would you move the chicken, and what else would you check?</p>
    <p><ExamLink href={foodsafeCrossContaminationPost.practicePath}>Start the 20-question FOODSAFE Level 1 practice set</ExamLink></p>

    <section>
      <h2>Block the path from raw food to ready-to-eat food</h2>
      <p>Put the raw chicken in a leakproof container on the lowest shelf, below the lettuce. In this scenario the lettuce will be served uncooked, so there is no cooking step to deal with contamination. If raw juices reached the lettuce, discard the affected food before service and clean and sanitize the contaminated surfaces.</p>
      <p><a href="https://www.bccdc.ca/health-info/prevention-public-health/meat-poultry-eggs-safety">BCCDC poultry handling and storage guidance</a></p>
    </section>

    <section className={styles.quiz}>
      <h2>Check a second route</h2>
      <p>Later, a coworker moves the chicken below the lettuce but puts a knife used for raw chicken beside the sandwich station. What still needs to change?</p>
      <details>
        <summary>Check your reasoning</summary>
        <p>Keep the used knife away from the sandwich station. Use a clean, sanitized knife for ready-to-eat ingredients and wash your hands before switching tasks. Storing the chicken below the lettuce protects it from drips. Separate, clean equipment and handwashing prevent transfer during prep.</p>
      </details>
      <p><a href="https://www.canada.ca/en/health-canada/services/meat-poultry-fish-seafood-safety/poultry-safety.html">Health Canada guidance on handling and preparing poultry</a></p>
    </section>

    <section>
      <h2>Try one FOODSAFE Level 1 question</h2>
      <p>Choose a kitchen task, submit an answer and read the explanation. Each question opens separately so you can return to your saved practice set.</p>
      <ul>{foodsafeTopics.map(item => <li key={item.href}><ExamLink href={item.href}>{item.label}</ExamLink></li>)}</ul>
    </section>
    <p className={styles.sources}>Quizeey provides independent practice. <a href="https://www.foodsafe.ca/courses/level-1.html">FOODSAFE Level 1 course information</a></p>
  </>;
}
