import { westernSaucesPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function WesternSaucesArticle() {
  return <>
    <p className={styles.lead}>두 냄비에 든 소스가 모두 희고 걸쭉합니다. 하나는 베샤멜, 하나는 벨루테입니다. 조리 기록에서 <strong>어떤 액체를 부었는지</strong> 찾아보세요.</p>
    <p><ExamLink href="/craftsman-cook-western-food?questId=8300262018&verNbr=202611">먼저 루 만드는 법 한 문제 풀기</ExamLink></p>
    <section>
      <h2>두 냄비에서 세 가지 소스가 나오는 과정</h2>
      <p>버터 같은 지방에 밀가루를 섞어 가열하면 루(roux)가 됩니다. 두 냄비 모두 루로 농도를 냈으니, ‘루를 썼다’는 단서만으로는 이름을 정하기 어렵습니다.</p>
      <ol className={styles.studySteps}>
        <li><strong>가 냄비에 우유를 부으면 베샤멜(Béchamel)</strong>
          <p>화이트 루에 우유를 조금씩 부어 저으면서 끓입니다. 완성한 베샤멜의 절반을 작은 그릇에 덜어 둡니다.</p>
          <ExamLink href="/craftsman-cook-western-food?questId=8300262019&verNbr=202611">우유로 만든 기본 소스 문제 풀기</ExamLink>
        </li>
        <li><strong>나 냄비에 밝은색 스톡을 부으면 벨루테(Velouté)</strong>
          <p>이 냄비에는 블론드 루와 밝은색 닭고기 스톡을 씁니다. 생선 스톡으로도 벨루테를 만들 수 있습니다. 루의 색을 외우기보다 바탕이 된 육수를 찾으세요.</p>
          <ExamLink href="/craftsman-cook-western-food?questId=8300262058&verNbr=202611">벨루테의 바탕 재료 문제 풀기</ExamLink>
        </li>
        <li><strong>가 냄비에 치즈를 녹이면 모네(Mornay)</strong>
          <p>가 냄비에 남은 베샤멜에 곱게 간 그뤼에르와 파르메산 치즈를 녹입니다. 이제 냄비에는 모네가, 따로 덜어 둔 그릇에는 베샤멜이 있습니다.</p>
          <ExamLink href="/craftsman-cook-western-food?questId=8300262059&verNbr=202611">모네를 만드는 재료 문제 풀기</ExamLink>
        </li>
      </ol>
    </section>
    <section className={styles.quiz} aria-labelledby="sauce-checks">
      <h2 id="sauce-checks">조리 기록으로 복습하기</h2>
      <p>Quizeey가 만든 두 사례입니다. 각각 답을 생각한 뒤 풀이를 펼쳐 보세요.</p>
      <h3>1. 그라탱에 쓴 소스는?</h3>
      <p>조리사가 작은 그릇에 덜어 둔 소스를 감자에 붓고 그 위에만 치즈를 뿌렸습니다. 감자에 부은 순간의 소스 이름은 무엇일까요?</p>
      <details>
        <summary>그라탱 풀이 보기</summary>
        <p><strong>베샤멜입니다.</strong> 그릇에 덜어 둔 시점에는 우유와 화이트 루로 만든 소스였습니다. 치즈를 녹여 모네로 만든 쪽은 가 냄비에 남은 절반입니다. 접시 위의 치즈와 소스 안에 녹인 치즈를 구별하세요.</p>
      </details>
      <h3>2. 생선 요리의 기록에서 빠진 단서는?</h3>
      <p>기록에는 ‘루로 농도를 낸 흰 소스를 생선에 곁들였다’고만 적혀 있습니다. 베샤멜과 벨루테 중 하나를 고르려면 조리사에게 무엇을 물어볼까요?</p>
      <details>
        <summary>생선 요리 풀이 보기</summary>
        <p><strong>“바탕으로 우유를 썼나요, 밝은색 스톡을 썼나요?”</strong> 우유라면 베샤멜, 밝은색 스톡이라면 벨루테입니다. 생선에 곁들였다는 말만으로 생선 스톡을 썼다고 판단할 수는 없습니다.</p>
      </details>
    </section>
    <aside className={styles.cta}>
      <h2>다른 양식 필기 문제도 풀어 볼까요?</h2>
      <p>링크로 연결한 네 문제는 Quizeey가 직접 만든 60문항에 포함됩니다. 11월 연습 화면에서 풀 문제 수를 선택할 수 있습니다.</p>
      <ExamLink href={westernSaucesPost.practicePath}>양식조리기능사 필기 연습하기</ExamLink>
    </aside>
    <section className={styles.sources}>
      <h2>출제기준과 조리 자료</h2>
      <ul>
        <li><a href="https://www.q-net.or.kr/crf005.do?gId=&amp;gSite=Q&amp;id=crf00503s02&amp;jmCd=7911">Q-Net 양식조리기능사 출제기준 안내</a></li>
        <li><a href="https://www.ciachef.edu/wp-content/uploads/2024/07/examining-sauces.pdf#page=6">미국요리학교(CIA)의 베샤멜과 벨루테 비교</a></li>
        <li><a href="https://www.escoffier.edu/blog/recipes/how-to-make-the-five-mother-sauces/">에스코피에 조리학교의 기본 소스와 파생 소스</a></li>
        <li><a href="https://www.ciaconsulting.org/wp-content/uploads/2026/01/Culinary-Essentials-for-Industry-Prof.-CG-v.100-CG.pdf#page=73">CIA의 모네 소스 조리법</a></li>
      </ul>
    </section>
  </>;
}
