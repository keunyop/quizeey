import type { Progress } from '@/lib/progress';
import type { Question } from '@/lib/quiz';

const tips: Record<string, string> = {
  'Ratios and rates': 'Write the units next to each number. For a rate, divide to find the amount per unit before scaling up.',
  Percentages: 'Identify the amount that represents 100%. For percent change, divide the change by the original amount.',
};

export function TopicResults({ questions, attempts }: { questions: Question[]; attempts: Progress['attempts'] }) {
  if (!questions.length || !questions.every(question => question.topic)) return null;
  const scores = new Map<string, { correct: number; answered: number; total: number }>();
  for (const { id, topic } of questions) {
    if (!topic) continue;
    const score = scores.get(topic) ?? { correct: 0, answered: 0, total: 0 };
    score.total++;
    if (attempts[id]) score.answered++;
    if (attempts[id]?.correct) score.correct++;
    scores.set(topic, score);
  }
  return <section className="topic-results" aria-label="Score by topic">
    <h3>Score by topic</h3>
    {[...scores].map(([topic, { correct, answered, total }]) => <div key={topic}>
      <p><strong>{topic}</strong> <span>{correct} of {total} correct</span></p>
      {answered < total && <small>{total - answered} unanswered</small>}
      {correct < answered && tips[topic] && <p>{tips[topic]}</p>}
    </div>)}
  </section>;
}
