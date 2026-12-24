'use client';
import { useState } from 'react';
import { gedSlopeAnchor, gedSlopeChecks, gedSlopeSource } from '@/lib/ged-slope';

function SlopeItem({ item, index }: { item: typeof gedSlopeChecks[number]; index: number }) {
  const [selected, select] = useState<number | null>(null);
  const [submitted, submit] = useState(false);
  return <fieldset className="ged-slope-check">
    <legend>{index + 1}. {item.stem}</legend>
    <div>{item.choices.map((choice, i) => <label key={choice}>
      <input type="radio" name={'slope-' + item.id} checked={selected === i} onChange={() => { select(i); submit(false); }} /> {choice}
    </label>)}</div>
    <button type="button" disabled={selected === null} onClick={() => submit(true)}>Check answer</button>
    <div aria-live="polite">{submitted && <p>
      <strong>{selected === item.answer ? 'Correct.' : 'Not quite.'} {item.choices[item.answer]}</strong> {item.reason}
    </p>}</div>
  </fieldset>;
}
export function GedSlopeChecks() {
  return <section id={gedSlopeAnchor} aria-labelledby="ged-slope-title">
    <h2 id="ged-slope-title">U.S. GED Math: slope and rate of change</h2>
    <p>Try three original self-checks. These are separate from the scored practice sets; your answers here are not saved.</p>
    {gedSlopeChecks.map((item, index) => <SlopeItem key={item.id} item={item} index={index} />)}
    <p>Scope: <a href={gedSlopeSource} rel="noopener noreferrer">GED Mathematical Reasoning educator guide</a>. These are independent practice questions, not official test items.</p>
  </section>;
}
