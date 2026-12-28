const checks = [
  {
    title: 'Two traveling exhibits',
    notes: ['Two traveling exhibits use replicas.', 'In Tide Lines, visitors turn a replica wheel to find out how a lock works.', 'In Under Glass, replicas may be viewed but not touched.'],
    goal: 'Contrast what visitors are allowed to do with the replicas.',
    choices: ['Both exhibits use replicas instead of displaying only original objects.', 'Tide Lines visitors operate a replica, whereas Under Glass visitors can only look at theirs.', 'A replica wheel demonstrates the operation of a lock in Tide Lines.', 'Under Glass displays replicas, while Tide Lines demonstrates how a lock works.'],
    key: 'B',
    why: 'B names an action at each exhibit: operating versus looking. A gives a similarity; C describes only Tide Lines. D mentions both exhibits, but never tells the reader that visitors at Under Glass cannot touch the replicas.',
  },
  {
    title: 'The reading club',
    notes: ['A reading club met ten times before moving to a bigger room and ten times afterward.', 'Median attendance rose from 12 to 18.', 'The club also changed its meeting day when it moved.'],
    goal: 'Report the change in attendance without assigning it an unsupported cause.',
    choices: ['Moving to a bigger room increased the club’s median attendance by six.', 'Six more readers attended every meeting after the club moved.', 'The change of meeting day attracted more readers than the change of room.', 'Median attendance was six higher in the later period; both the room and the meeting day had changed.'],
    key: 'D',
    why: 'D reports the difference between the two medians (18 − 12 = 6) without explaining it away. The notes cannot separate the effect of the room from that of the day, so neither A nor C is supported. A six-person difference in the middle values does not establish B’s claim about every meeting.',
  },
  {
    title: 'The sketch drawers',
    notes: ['A field index is a list of observation labels arranged alphabetically.', 'Nia’s field index lists the drawer that holds each labeled sketch.', 'Nia filed the sketches in 14 drawers.'],
    goal: 'Introduce the term “field index” to a new reader and illustrate what Nia’s index lets a reader do.',
    choices: ['A field index is an alphabetical list of observation labels; Nia’s lets a reader use a label to locate the drawer containing its sketch.', 'Nia stored her sketches in 14 drawers and recorded their locations in her field index.', 'An alphabetical list of observation labels is called a field index, and Nia made one.', 'Nia’s field index lists the drawers that hold the sketches, not the dates on which she drew them.'],
    key: 'A',
    why: 'A gives both the definition and a concrete use: a reader looks up a label to find a drawer. B uses the term without defining it. C defines it without illustrating the lookup. D neither defines the index nor has support for its claim about dates.',
  },
] as const;

export const satSynthesisAnchor = 'sat-rhetorical-synthesis';
export const synthesisQuestionPath = '/en/sat-reading-writing?questId=8000024423&verNbr=202610';

export function SatSynthesisChecks() {
  return <section id={satSynthesisAnchor} aria-labelledby="synthesis-title" className="sat-synthesis-checks">
    <h2 id="synthesis-title">SAT rhetorical synthesis: turn notes into a sentence</h2>
    <p>Read the goal before the notes. If the goal asks for a difference, underline one detail on each side of that difference. Then check the choices: even a true sentence can miss the assignment.</p>
    <p>For each fictional set of notes, choose the sentence that best meets the goal. These three original self-checks are not scored or saved.</p>
    {checks.map((item, i) => <section key={item.title} aria-labelledby={'synthesis-q' + i}>
      <h3 id={'synthesis-q' + i}>{i + 1}. {item.title}</h3>
      <p><strong>Writing goal:</strong> {item.goal}</p>
      <ul aria-label={'Notes for question ' + (i + 1)}>{item.notes.map(note => <li key={note}>{note}</li>)}</ul>
      <ol type="A" aria-label={'Choices for question ' + (i + 1)}>{item.choices.map(choice => <li key={choice}>{choice}</li>)}</ol>
      <details><summary>Explain synthesis question {i + 1}</summary><p><strong>Answer: {item.key}.</strong> {item.why}</p></details>
    </section>)}
    <p>Now <a href={synthesisQuestionPath} data-google-vignette="false">answer a scored question about using notes</a>. This separate question checks your choice.</p>
    <p><a href="https://satsuite.collegeboard.org/practice/student-question-bank/reading-writing">College Board’s Reading and Writing skill list</a> places rhetorical synthesis under Expression of Ideas. These are independent practice questions, not official SAT items.</p>
  </section>;
}
