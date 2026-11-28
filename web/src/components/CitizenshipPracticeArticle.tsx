import { citizenshipPracticePost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function CitizenshipPracticeArticle() {
  return <>
    <p className={styles.lead}>Does a vote choose a representative or decide a proposal? The answer depends on the ballot. Try one example below for the country where you plan to apply, then open its free set of eight original Quizeey questions. Each answer comes with an explanation.</p>

    <section aria-labelledby="canadian-citizenship">
      <h2 id="canadian-citizenship">Canada · Preparing for citizenship</h2>
      <p>The Canadian citizenship test draws on <cite>Discover Canada</cite>. Its chapter on government is a good place to practise a distinction that matters in daily life. Canadians elect representatives at several levels, and each level has its own responsibilities. <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-citizenship/test/study.html">IRCC citizenship test study guide</a></p>
      <p><strong>A province plans to revise its school curriculum. Which legislature would you follow for the debate on education policy?</strong></p>
      <details><summary>Check the Canadian example</summary>
        <p>Follow the provincial legislature. Education falls within provincial responsibility. If the debate concerned Canadian citizenship law, you would follow the federal Parliament in Ottawa. The subject of the proposal tells you which level of government to look at. <a href="https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/how-canadians-govern-themselves.html">Discover Canada on the federal system</a></p>
      </details>
      <p><ExamLink href={citizenshipPracticePost.practicePath}>Practise Canadian citizenship questions</ExamLink></p>
    </section>

    <section aria-labelledby="uk-settlement">
      <h2 id="uk-settlement">United Kingdom · Preparing for settlement or citizenship</h2>
      <p>A settlement or British citizenship application may require the Life in the UK Test. Check the guidance for your application, then study the official <cite>Guide for New Residents</cite>. The test covers material in that handbook. <a href="https://www.gov.uk/life-in-the-uk-test">GOV.UK test and handbook guidance</a></p>
      <p><strong>Your constituency has elected a new MP. In which House will that person represent you?</strong></p>
      <details><summary>Check the UK example</summary>
        <p>The House of Commons. Each constituency elects one MP. That MP represents local residents, including people who voted for another candidate. Remembering who the voters choose helps you distinguish the Commons from the House of Lords. <a href="https://www.parliament.uk/about/mps-and-lords/members/">UK Parliament on the role of an MP</a></p>
      </details>
      <p><ExamLink href="/en/life-in-the-uk-test?verNbr=202611">Practise Life in the UK questions</ExamLink></p>
    </section>

    <section aria-labelledby="australian-citizenship">
      <h2 id="australian-citizenship">Australia · Preparing for citizenship</h2>
      <p>Use <cite>Australian Citizenship: Our Common Bond</cite> to study Australian government, civic responsibilities and values. As you read about voting, notice what each ballot asks the voter to decide. <a href="https://immi.homeaffairs.gov.au/citizenship-subsite/Pages/Test-and-interview/citizenship-test.aspx">Home Affairs citizenship test guidance</a></p>
      <p><strong>An Australian voter receives a ballot asking whether a proposed change to the Australian Constitution should go ahead. What kind of vote is this?</strong></p>
      <details><summary>Check the Australian example</summary>
        <p>A referendum. The voter writes Yes or No on the proposed constitutional change. In a federal election, voters choose representatives for Parliament. Read the ballot for that distinction before choosing an answer. <a href="https://www.aec.gov.au/community/what-is-a-referendum.htm">Australian Electoral Commission on referendums</a></p>
      </details>
      <p><ExamLink href="/en/australian-citizenship-test?verNbr=202611">Practise Australian citizenship questions</ExamLink></p>
    </section>
    <p>When you finish your set, pick one answer you guessed. Close the explanation and write down the detail that settles it, such as “education belongs to the province” or “a referendum asks about a constitutional change.” Use that phrase to find the topic again in the official guide.</p>
  </>;
}
