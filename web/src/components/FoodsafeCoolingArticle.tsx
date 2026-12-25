import { foodsafeCoolingPost, foodsafeCrossContaminationPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function FoodsafeCoolingArticle() {
  return <>
    <p className={styles.lead}>Two batches of soup reach 4°C by the end of the shift. Only one log shows that the cook met both cooling deadlines. Can you tell which one?</p>
    <p><ExamLink href={foodsafeCoolingPost.practicePath}>Try a free question on cooling soup</ExamLink></p>
    <section>
      <h2>Mark two deadlines on the log</h2>
      <p>For these examples, use <a href="https://www.healthlinkbc.ca/living-well/healthy-schools/bc-school-food-toolkit/food-safety">HealthLink BC’s two-stage cooling guidance</a>. Start with the time the soup reaches 60°C.</p>
      <ol>
        <li>Cool from 60°C to 20°C within two hours.</li>
        <li>Cool from 20°C to 4°C within the next four hours.</li>
      </ol>
      <p>Compare the time and the temperature at each step. A cold reading at the end tells you very little about the first two hours.</p>
    </section>
    <section className={styles.quiz}>
      <h2>Which batch met both deadlines?</h2>
      <p>Both cooks recorded the temperature at the centre of the soup. Each batch started at 60°C at noon.</p>
      <table className={styles.table}>
        <caption>Soup temperatures during the lunch shift</caption>
        <thead><tr><th scope="col">Time</th><th scope="col">Batch A</th><th scope="col">Batch B</th></tr></thead>
        <tbody>
          <tr><th scope="row">Noon</th><td>60°C</td><td>60°C</td></tr>
          <tr><th scope="row">2 pm</th><td>24°C</td><td>20°C</td></tr>
          <tr><th scope="row">5 pm</th><td>4°C</td><td>4°C</td></tr>
        </tbody>
      </table>
      <details>
        <summary>Compare batches A and B</summary>
        <p><strong>Batch B met both deadlines.</strong> It reached 20°C in two hours, then 4°C in another three. Batch A was still 4°C above the first target at 2 pm. Finishing in five hours cannot make up for missing that first deadline.</p>
      </details>
    </section>
    <section className={styles.quiz}>
      <h2>What can you conclude about batch C?</h2>
      <p>The log shows 60°C at 11 am and 4°C at 4 pm. The middle entry is blank. Does this prove that the cook missed a deadline?</p>
      <details>
        <summary>Check the missing reading</summary>
        <p><strong>There is too little evidence to decide.</strong> The cook needed to reach 20°C by 1 pm. Both A and B took five hours overall, yet their readings at the two-hour mark differed. Look for a recorded time and temperature that establish when C reached 20°C.</p>
      </details>
      <p><ExamLink href="/en/foodsafe-level-1?questId=8300240006&amp;verNbr=202611">Answer a question about cooling records</ExamLink></p>
    </section>
    <section>
      <h2>What would you change for the next batch?</h2>
      <p>The centre of a deep pot can stay warm while the surface cools. Divide the soup among shallow pans and leave space for air to circulate. Check the centre with a sanitized probe thermometer and record the time with each reading. Follow your kitchen’s food safety plan if a limit is missed or a record is incomplete.</p>
      <p><ExamLink href="/en/foodsafe-level-1?verNbr=202611">Open the free November FOODSAFE Level 1 practice set</ExamLink> or <a href={foodsafeCrossContaminationPost.path}>work through a cross-contamination case</a>.</p>
    </section>
    <p className={styles.sources}>These are original Quizeey exercises for <a href="https://www.foodsafe.ca/courses/level-1.html">FOODSAFE Level 1</a> learners in British Columbia. See also <a href="https://www.vch.ca/sites/default/files/import/documents/Guidelines-for-food-safety-management-plans.pdf#page=27">Vancouver Coastal Health’s cooling and thermometer guidance</a>.</p>
  </>;
}
