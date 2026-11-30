import { bcTrafficLightsPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function BcTrafficLightsArticle() {
  return <>
    <p className={styles.lead}>You want to turn left at a B.C. intersection. The light facing you is flashing green and a van is approaching from the opposite direction. Can you turn ahead of it? Picture the shape of the light before you answer.</p>

    <section>
      <h2>When the green light is a circle</h2>
      <p>A flashing green circle marks a pedestrian-controlled signal. The van may still have a green light too. Wait for a safe gap in oncoming traffic and check the crosswalk before completing the turn. The flashing circle gives you no advance left turn.</p>
    </section>

    <section>
      <h2>Change one detail to a left arrow</h2>
      <p>Now imagine a flashing green left arrow beside a steady red circle. A driver turning left may follow the arrow once the way is clear. A driver in the through lane must wait at the red. Naming your intended movement helps you pick the signal that applies to you.</p>
    </section>

    <section>
      <h2>Try another pair of lights</h2>
      <p>On your way home, you reach an empty intersection with a flashing red light facing you. Would your first action change if the light flashed yellow?</p>
      <details><summary>Check your reasoning</summary>
        <p>At flashing red, come to a full stop, check for others and continue when safe. At flashing yellow, slow down and check carefully as you approach. An empty intersection still requires a stop on flashing red.</p>
      </details>
      <p><a href="https://www.icbc.com/assets/en/7CsgGUXEIxCwW8xQrqyoLu/drivers3.pdf#page=9">See the signal drawings in ICBC’s Learn to Drive Smart, chapter 3, page 37 (PDF)</a>.</p>
    </section>

    <p><ExamLink href={bcTrafficLightsPost.practicePath}>Start the 30-question BC Class 7 practice set on Quizeey</ExamLink></p>
  </>;
}
