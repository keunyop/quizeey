const passageChecks = [
  {
    title: 'The pocket atlas',
    passage: 'The makers of a pocket atlas expected its street names to be harder to read once the maps were reduced. In a trial, ___, readers identified street names just as accurately on the pocket maps as on the full-size originals.',
    choices: ['for instance', 'however', 'accordingly', 'likewise'],
    answer: 'however',
    explanation: 'The expectation was that readers would do worse; the result was that they did just as well. That reversal calls for a contrast. The result is not an example of the predicted difficulty, a consequence of that difficulty, or a similar outcome.',
  },
  {
    title: 'The rehearsal archive',
    passage: 'A choir’s recorder could store twelve rehearsals and was already full. ___, the archivist had to move one recording off the device before it could save the next rehearsal.',
    choices: ['Meanwhile', 'For instance', 'Consequently', 'In contrast'],
    answer: 'Consequently',
    explanation: 'The full recorder is the reason a recording had to be moved. The next sentence gives a consequence, not a simultaneous event, an example of a type of recorder, or a contrasting fact.',
  },
  {
    title: 'The catalogue note',
    passage: 'A worn exhibition catalogue preserves details about how the museum acquired objects. ___, a handwritten note beside the entry for a wooden spool names the tailor who donated it in 1908.',
    choices: ['For example', 'Even so', 'In return', 'Otherwise'],
    answer: 'For example',
    explanation: 'The note about the spool gives one particular instance of the acquisition details mentioned in the first sentence. Nothing is surprising, exchanged in return, or offered as an alternative.',
  },
] as const;

export const satTransitionAnchor = 'sat-transition-practice';

export function SatTransitionChecks() {
  return <section id={satTransitionAnchor} aria-labelledby="sat-transition-title" className="sat-transition-checks">
    <h2 id="sat-transition-title">SAT Reading and Writing: transition practice</h2>
    <p>Cover the choices first. Read both sentences, then name the link in your own words. Choose the word or phrase that makes that link clear.</p>
    <p>These three fictional passages are original self-checks. Your answers here are not scored or saved.</p>
    {passageChecks.map((check, i) => <section key={check.title} aria-labelledby={'transition-' + i}>
      <h3 id={'transition-' + i}>{i + 1}. {check.title}</h3>
      <p>{check.passage}</p>
      <ol type="A" aria-label={'Choices for question ' + (i + 1)}>{check.choices.map(choice => <li key={choice}>{choice}</li>)}</ol>
      <details><summary>Explain transition {i + 1}</summary>
        <p><strong>{check.answer}.</strong> {check.explanation}</p>
      </details>
    </section>)}
    <p>Exam scope: <a href="https://satsuite.collegeboard.org/higher-ed-professionals/sat-validity/content-domains">College Board lists transitions under Expression of Ideas</a>. These are not official SAT items.</p>
    <p>For a different skill, <a href="/en/sat-reading-writing?verNbr=202612&amp;count=5" data-google-vignette="false">start the scored evidence and inference set</a>.</p>
  </section>;
}
