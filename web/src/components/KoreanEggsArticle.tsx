import { koreanEggsPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function KoreanEggsArticle() {
  return <>
    <p className={styles.lead}>달걀찜도 머랭도 처음에는 달걀을 젓습니다. 그런데 한쪽은 거품을 걷어 내고, 다른 쪽은 거품을 살립니다. 문제에서 <strong>어느 순간에 무엇이 달라졌는지</strong> 찾아보세요.</p>
    <p><ExamLink href="/craftsman-cook-korean-food?questId=8300014008&verNbr=202611">먼저 달걀찜 한 문제 풀기</ExamLink></p>

    <section>
      <h2>굳었나요, 기름방울이 퍼졌나요, 공기가 들어갔나요?</h2>
      <ul className={styles.studySteps}>
        <li><strong>달걀찜이 숟가락에 한 덩이로 떠진다 → 열응고성</strong>
          <p>흐르던 달걀물에 열을 가하면 단백질이 펼쳐지고 서로 연결됩니다. 그물처럼 얽힌 단백질이 물을 붙잡아 부드럽게 굳습니다. 지나치게 가열하면 조직이 조밀해지면서 물이 빠져나와 식감이 거칠어질 수 있습니다.</p>
        </li>
        <li><strong>드레싱 속 기름방울이 쉽게 합쳐지지 않는다 → 유화성</strong>
          <p>식초에 식용유를 조금씩 넣고 저으면 기름이 작은 방울로 나뉩니다. 노른자의 레시틴은 물과 기름의 경계에서 작용해 방울이 다시 뭉치는 것을 늦춥니다. 매끈해 보여도 기름은 작은 방울로 남아 있습니다.</p>
          <ExamLink href="/craftsman-cook-korean-food?questId=8300014009&verNbr=202611">소스에 넣는 노른자의 역할 풀어 보기</ExamLink>
        </li>
        <li><strong>흰자를 휘저었더니 부피가 커진다 → 기포성</strong>
          <p>거품기가 공기를 끌어들입니다. 흰자 단백질은 공기방울 둘레에 얇은 막을 만들어 거품을 유지합니다. 흰자 거품을 만들 때는 볼과 거품기에 기름기가 남았는지도 살펴보세요.</p>
          <ExamLink href="/craftsman-cook-korean-food?questId=8300014010&verNbr=202611">흰자 거품이 잘 생기지 않는 이유 풀어 보기</ExamLink>
        </li>
      </ul>
    </section>

    <section className={styles.quiz} aria-labelledby="egg-cases">
      <h2 id="egg-cases">조리 기록 두 줄에서 단서 찾기</h2>
      <p>Quizeey가 만든 두 사례입니다. 답을 떠올린 뒤 풀이를 펼쳐 보세요.</p>
      <h3>1. 거품을 걷어 냈는데도 왜 굳을까요?</h3>
      <p>달걀과 물을 젓가락으로 잘 풀고 표면의 거품을 걷어 냈습니다. 찌고 나니 그릇을 기울여도 모양이 유지됩니다. 이 마지막 변화를 설명하는 성질은 무엇일까요?</p>
      <details>
        <summary>달걀찜 풀이 보기</summary>
        <p><strong>열응고성입니다.</strong> 젓는 동안 생긴 거품은 이미 걷어 냈습니다. 기포성은 공기방울이 유지되는 이유를, 유화성은 기름방울이 고르게 퍼져 있는 이유를 설명합니다. 여기서 모양을 잡아 준 것은 찌는 동안 서로 연결된 단백질입니다.</p>
      </details>
      <h3>2. 같은 기름이 왜 한쪽에서는 방해가 될까요?</h3>
      <p>가 그릇에서는 노른자와 식초에 기름을 섞어 드레싱을 만들었습니다. 나 그릇에서는 흰자를 휘저어 거품을 냈습니다. 두 그릇에 각각 무엇이 방울로 퍼져 있을까요? 나 그릇에 기름기가 남아 있다면 어떤 문제가 생길까요?</p>
      <details>
        <summary>두 그릇 풀이 보기</summary>
        <p><strong>가에는 기름방울, 나에는 공기방울이 퍼져 있습니다.</strong> 가에서는 노른자가 기름방울의 분산을 돕습니다. 나에서는 기름기가 흰자 단백질이 공기방울을 감싸는 일을 방해해 거품이 잘 생기지 않을 수 있습니다. 두 그릇 모두 저었지만 무엇을 붙잡아 두는지가 다릅니다.</p>
      </details>
    </section>

    <aside className={styles.cta}>
      <h2>한식 필기 연습 이어 가기</h2>
      <p>이 글에 연결한 세 문제는 Quizeey가 직접 만든 2026년 11월 연습 80문항에 들어 있습니다. 회차 화면에서 풀 문제 수를 선택하거나 저장한 진도를 이어 가세요.</p>
      <ExamLink href={koreanEggsPost.practicePath}>한식조리기능사 11월 연습 열기</ExamLink>
    </aside>
    <section className={styles.sources}>
      <h2>시험 정보와 조리 원리 출처</h2>
      <p>2027년 1월 1일에 확인했습니다. 예제와 연습문제는 공식 기출문제를 재현하지 않았습니다.</p>
      <ul>
        <li><a href="https://q-net.or.kr/crf005.do?id=crf00503&amp;jmCd=7910">Q-Net 한식조리기능사 종목 정보</a></li>
        <li>American Egg Board의 <a href="https://www.incredibleegg.org/professionals/manufacturers/real-egg-functionality/coagulation-thickening/">달걀 단백질의 응고</a>와 <a href="https://www.incredibleegg.org/professionals/manufacturers/real-egg-functionality/emulsification/">노른자의 유화 작용</a></li>
        <li><a href="https://afs.mgcafe.uky.edu/files/5-cooking_methods.pdf#page=7">켄터키대학교의 달걀 조리와 과응고 설명(PDF)</a></li>
        <li><a href="https://www.ces.ncsu.edu/wp-content/uploads/2014/10/Egg-Foams-Handout.pdf?fwd=no">노스캐롤라이나 주립대학교의 흰자 거품과 지방의 영향(PDF)</a></li>
      </ul>
    </section>
  </>;
}
