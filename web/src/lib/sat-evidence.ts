export const satEvidence = {
  id: '244', version: 202612, path: '/en/sat-reading-writing',
  title: 'SAT Reading and Writing: Command of Evidence and Inferences',
  scope: 'Try five original questions on choosing textual evidence, comparing quantitative evidence and drawing supported inferences. Independent practice; not an official College Board test or score predictor.',
  source: 'https://satsuite.collegeboard.org/k12-educators/about/alignment/reading',
  questions: [
    {
      topic: 'Textual evidence', difficulty: 'easy',
      prompt: 'In a fictional history of the Lantern Theatre, a historian proposes that the theatre kept its afternoon shows in the winter of 1912 primarily because nearby factory workers could attend them after their shifts. Which discovery would most directly support that explanation?',
      choices: ['A manager’s note says the afternoon series was retained because ticket sales to workers leaving the early factory shift covered its costs.', 'A playbill lists afternoon and evening shows at the same price.', 'A newspaper calls the evening performances popular.', 'The factory’s winter records list fewer workers than its summer records.'],
      explanation: 'The note connects the decision to keep the shows with revenue from the particular audience the historian identifies. Equal prices do not identify who attended. Evening attendance concerns a different performance, and the factory’s staffing totals do not establish ticket sales.',
    },
    {
      topic: 'Quantitative evidence', difficulty: 'medium',
      prompt: 'In a fictional museum trial, visitors using map P found the exit without help in 18 of 24 trials in the north wing and 9 of 12 in the south wing. With map Q, visitors succeeded in 14 of 20 trials in the north wing and 16 of 20 in the south. Which comparison correctly uses the success rates?',
      choices: ['P’s rate was higher in the north wing but lower in the south wing.', 'P’s rate was higher in both wings.', 'Q’s rate was higher in both wings.', 'The two maps had equal rates in the south wing only.'],
      explanation: 'Map P succeeded in 75% of trials in each wing. Map Q succeeded in 70% in the north and 80% in the south. The higher-rate map therefore changes between wings: neither map leads in both, and the southern rates are not tied.',
    },
    {
      topic: 'Inferences', difficulty: 'easy',
      prompt: 'In a fictional town’s exhibition catalogue, every displayed quilt is paired with a maker’s statement. The catalogue reproduces some statements in translation. It does not say which languages the quilt makers spoke. Which conclusion is best supported?',
      choices: ['At least one reproduced statement is presented in a language other than that of its source.', 'Each quilt maker wrote in more than one language.', 'Every displayed quilt has a translated statement.', 'The exhibition selected quilts mainly to represent different languages.'],
      explanation: 'A translation presents a statement in another language. That tells us nothing about the maker’s own command of languages, does not establish that every statement was translated, and gives no reason for the exhibition’s choice of quilts.',
    },
    {
      topic: 'Textual evidence', difficulty: 'medium',
      prompt: 'A critic argues that, in a fictional poem, the speaker initially treats a station clock as a reliable guide but comes to doubt it. Which pair of lines, quoted in the order in which they appear, best supports the critic’s claim?',
      choices: ['“Its hands appoint my every step” / “Now I ask the sky if it is right.”', '“The station door clicks shut” / “Beyond the track, the hillside pales.”', '“I mistrust its solemn hands” / “At last it tells me when to go.”', '“The clock above the platform gleams” / “Its brass has dimmed beneath the rain.”'],
      explanation: 'Letting the hands direct each step signals trust; checking the clock against the sky signals doubt. The door and hillside do not establish an attitude toward time. Mistrust followed by acceptance reverses the claim. Changes in the clock’s finish describe its appearance rather than the speaker’s confidence.',
    },
    {
      topic: 'Quantitative evidence', difficulty: 'medium',
      prompt: 'For a fictional archive, a data team reports the median time that volunteers needed to label a record: 12 minutes before a new form and 9 minutes afterward. The two groups of volunteers were different. Which statement stays within the evidence?',
      choices: ['The median measured time was lower in the second group, but the comparison does not isolate the form’s effect.', 'Every volunteer in the second group was faster than every volunteer in the first.', 'The change in form saved each volunteer exactly three minutes.', 'More volunteers participated after the change than before it.'],
      explanation: 'Nine minutes is a lower median than twelve. Different groups used the forms, so the team cannot attribute the difference to the form alone. Medians do not order every individual across groups, prove a fixed saving for each person, or reveal the number of volunteers.',
    },
  ],
};
