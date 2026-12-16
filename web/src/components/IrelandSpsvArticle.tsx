import { irelandSpsvForms, irelandSpsvFormPath } from '@/lib/ireland-spsv';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function IrelandSpsvArticle() {
  return <>
    <p className={styles.lead}>Can you get 70 out of 90 questions right and still miss the pass mark on Ireland’s SPSV Driver Entry Test? Yes. It matters which questions you got right.</p>
    <section aria-labelledby="spsv-revision-modules">
      <h2 id="spsv-revision-modules">Which module needs work?</h2>
      <p>On your first sitting, you take both modules. <strong>Industry Knowledge</strong> covers the rules and good practice for drivers across Ireland (54 questions). <strong>Area Knowledge</strong> covers the county you choose when booking (36 questions).</p>
      <p>You need <strong>75% in each module</strong>. Say you get 40 out of 54 in Industry and 30 out of 36 in Area. That’s nearly 78% overall, but only 74% in Industry. More time learning local routes won’t fix that gap.</p>
      <p>If you passed just one module, the <a href="https://www.nationaltransport.ie/taxi/driver-licensing/applying-for-an-spsv-driver-licence/the-spsv-driver-entry-test/">National Transport Authority (NTA)</a> says you can resit the other on its own. You have 12 months from the original test to pass it. After that, you’ll need to sit both again.</p>
      <p>If Area is the one you need, use the <a href="https://www.nationaltransport.ie/taxi/driver-licensing/applying-for-an-spsv-driver-licence/">NTA’s county study list</a> and a local map. The sets below cover Industry only.</p>
    </section>
    <section className={styles.quiz} aria-labelledby="spsv-revision-receipt">
      <h2 id="spsv-revision-receipt">A passenger pays by card. Which receipt counts?</h2>
      <p>You’ve just dropped a passenger at the station. They tap their card and the card machine prints a slip. Is that all you need to offer them for the taxi fare?</p>
      <details>
        <summary>Check your answer</summary>
        <p><strong>No. Offer the printed taximeter receipt as well.</strong> The slip confirms the card payment. The taximeter receipt identifies the taxi and gives details of the journey. That’s the one the passenger needs if they have a query about the fare.</p>
        <p>Now change one detail: the passenger pays in cash. Would your answer change? You still offer the taximeter receipt. The key word was <em>taxi</em>, not <em>card</em>.</p>
      </details>
      <p>See <a href="https://www.transportforireland.ie/getting-around/by-taxi/customer-information/">Transport for Ireland’s receipt guidance</a> and <a href="https://www.nationaltransport.ie/wp-content/uploads/2026/10/NTA_SPSV_OfficialManual_v8.1-FINAL.pdf#page=125">the NTA manual, chapter 7, page 125</a>.</p>
    </section>
    <section aria-labelledby="spsv-revision-sets">
      <h2 id="spsv-revision-sets">How to use the two practice sets</h2>
      <ol className={styles.studySteps}>
        <li><ExamLink href={irelandSpsvFormPath(irelandSpsvForms[0].version)}>Try Set A: 54 Industry Knowledge questions</ExamLink>. Keep a note of any answer you guessed, even if you got it right.</li>
        <li>For each guess or mistake, write one sentence explaining what decided the answer. For example: “In a taxi, changing the payment method doesn’t change which receipt to offer.” Check your reasoning against the manual.</li>
        <li><ExamLink href={irelandSpsvFormPath(irelandSpsvForms[1].version)}>Try Set B: 54 fresh questions</ExamLink> without your notes. Can you spot the same rule when the story changes? If it catches you out twice, start your next revision session there.</li>
      </ol>
      <p>Both sets are untimed and each practice question has one best answer. Some official questions ask for two. Quizeey wrote these questions independently. They aren’t official NTA questions or past papers.</p>
    </section>
  </>;
}
