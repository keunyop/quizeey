import { sqldLeftJoinPost, blogPost } from '@/lib/blog';
import { ExamLink } from './ExamLink';
import styles from './blog.module.css';

export function SqldLeftJoinArticle() {
  return <>
    <p className={styles.lead}>회원은 모두 보이되 결제 완료 주문만 붙이고 싶다면, 주문 상태 조건을 어디에 놓아야 할까요? <code>LEFT JOIN</code>의 <code>ON</code>에 놓으면 회원을 남기고, 조인 뒤 <code>WHERE</code>에 놓으면 결제 완료 주문이 없는 회원 행은 사라집니다. 직접 만든 작은 표로 두 결과를 비교해 보세요.</p>

    <p><a href="#sqld-join-count">LEFT JOIN 집계 3문제로 바로가기</a></p>

    <section aria-labelledby="sqld-join-data"><h2 id="sqld-join-data">회원 3명과 주문 3건으로 결과 세기</h2>
      <p>다음 표는 이 글을 위해 만든 예제입니다. <code>paid</code>는 결제 완료, <code>cancelled</code>는 취소를 뜻합니다. 회원 3번은 주문이 없습니다.</p>
      <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="회원과 주문 예제 표, 가로로 스크롤할 수 있음">
        <table className={styles.table}><caption>회원</caption><thead><tr><th scope="col">member_id</th><th scope="col">이름</th></tr></thead><tbody><tr><th scope="row">1</th><td>가람</td></tr><tr><th scope="row">2</th><td>나래</td></tr><tr><th scope="row">3</th><td>다온</td></tr></tbody></table>
        <table className={styles.table}><caption>주문</caption><thead><tr><th scope="col">order_id</th><th scope="col">member_id</th><th scope="col">status</th></tr></thead><tbody><tr><th scope="row">101</th><td>1</td><td>paid</td></tr><tr><th scope="row">102</th><td>1</td><td>cancelled</td></tr><tr><th scope="row">103</th><td>2</td><td>cancelled</td></tr></tbody></table>
      </div>
    </section>

    <section aria-labelledby="sqld-join-on"><h2 id="sqld-join-on">조건을 ON에 두면 회원 3명이 남습니다</h2>
      <pre className={styles.code}><code>{`SELECT m.member_id, o.order_id
FROM members AS m
LEFT JOIN orders AS o
  ON o.member_id = m.member_id AND o.status = 'paid'
ORDER BY m.member_id;`}</code></pre>
      <p>회원 1번은 결제 완료 주문 101번과 매칭됩니다. 회원 2번은 주문 103번이 있지만 취소 상태라 이 <code>ON</code> 조건에는 맞지 않습니다. 회원 3번은 주문 자체가 없습니다. <code>LEFT JOIN</code>은 매칭되지 않은 두 회원도 오른쪽 열을 <code>NULL</code>로 채워 각각 한 행씩 남깁니다.</p>
      <table className={styles.table}><caption>ON에 주문 상태 조건을 둔 결과: 3행</caption><thead><tr><th scope="col">member_id</th><th scope="col">order_id</th></tr></thead><tbody><tr><th scope="row">1</th><td>101</td></tr><tr><th scope="row">2</th><td>NULL</td></tr><tr><th scope="row">3</th><td>NULL</td></tr></tbody></table>
      <p>여기서 <code>order_id IS NULL</code>은 “결제 완료 주문과 매칭되지 않았다”는 뜻입니다. 회원 2번처럼 취소 주문이 있을 수도 있으므로 “주문이 전혀 없다”와 혼동하지 마세요.</p>
    </section>

    <section aria-labelledby="sqld-join-where"><h2 id="sqld-join-where">같은 조건을 WHERE에 두면 1행만 남습니다</h2>
      <pre className={styles.code}><code>{`SELECT m.member_id, o.order_id
FROM members AS m
LEFT JOIN orders AS o ON o.member_id = m.member_id
WHERE o.status = 'paid'
ORDER BY m.member_id;`}</code></pre>
      <p>먼저 조인하면 회원 1번의 두 주문, 회원 2번의 취소 주문, 회원 3번의 <code>NULL</code> 확장 행이 만들어집니다. 그다음 <code>WHERE</code>는 결제 완료 행만 남깁니다. 취소 주문은 조건이 거짓이고, 회원 3번의 <code>NULL = 'paid'</code>도 참이 아니므로 제외됩니다. 최종 결과는 회원 1번과 주문 101번 한 행입니다.</p>
      <p>따라서 “결제 완료 주문이 있는 회원만” 찾는다면 이 쿼리도 맞습니다. “모든 회원을 보이며 결제 완료 주문만 붙이기”가 목적이라면 앞의 <code>ON</code> 방식이 맞습니다.</p>
    </section>

    <section className={styles.quiz} aria-labelledby="sqld-join-check"><p className={styles.eyebrow}>원본 확인 문제 · 공식 기출문항 아님</p><h2 id="sqld-join-check">취소 주문만 있는 회원도 결과에 남기려면?</h2>
      <p>모든 회원을 출력하고, 결제 완료 주문이 있을 때만 해당 주문번호를 붙이려 합니다. 어떤 방법이 맞을까요?</p>
      <ol><li><code>LEFT JOIN orders ON 회원번호 일치 AND status = 'paid'</code></li><li><code>LEFT JOIN orders ON 회원번호 일치 WHERE status = 'paid'</code></li><li><code>INNER JOIN orders ON 회원번호 일치 AND status = 'paid'</code></li><li><code>CROSS JOIN orders</code> 뒤 주문 상태는 확인하지 않기</li></ol>
      <details><summary>정답과 오답 이유 보기</summary><p><strong>정답은 1번입니다.</strong> 결제 완료 주문에 매칭되지 않아도 왼쪽 회원 행이 남습니다. 2번은 조인 후 필터가 취소·미매칭 행을 제거합니다. 3번은 내부 조인이므로 매칭되지 않은 회원을 남기지 않습니다. 4번은 모든 회원·주문 조합을 만들며 결제 완료 주문만 붙인다는 조건을 만족하지 않습니다.</p></details>
    </section>

    <section className={styles.quiz} aria-labelledby="sqld-join-count"><h2 id="sqld-join-count">LEFT JOIN 뒤 행과 값 세기: 3문제</h2>
      <p>보기에서 답을 고른 뒤 해설을 펼쳐 보세요. 이 글 안의 연습은 점수나 진도에 반영되지 않습니다.</p>
      <h3>1. 확정 예약이 없는 열람실</h3>
      <p>열람실은 가·나·다 세 곳입니다. 가에는 확정 1건과 취소 1건, 나에는 취소 2건, 다에는 예약이 없습니다. 예약 ID는 기본키입니다. 열람실에 예약을 <code>LEFT JOIN</code>할 때 <code>ON</code>에서 같은 열람실의 확정 예약만 붙인 뒤, 열람실별로 묶어 <code>HAVING COUNT(b.id) = 0</code>을 적용합니다. 남는 열람실은?</p>
      <ol><li>다</li><li>가·나</li><li>나·다</li><li>없음</li></ol>
      <details><summary>1번 정답과 풀이</summary><p><strong>③ 나·다.</strong> 나의 예약 두 건은 모두 취소라서 확정 예약과 매칭되지 않습니다. 나와 다는 각각 오른쪽 ID가 NULL인 한 행이 남습니다. 두 그룹 모두 <code>COUNT(b.id)</code>는 0입니다. 가는 확정 예약 1건이 있어 제외됩니다. <code>COUNT(*)</code>로 바꾸면 NULL로 채운 행도 셉니다.</p></details>
      <h3>2. 0점과 점수가 없는 기록</h3>
      <p>한 교실의 점검 기록 3건이 모두 <code>LEFT JOIN</code>에 매칭됐습니다. ID는 31·32·33, 점수는 차례대로 0·NULL·6입니다. 이 교실의 <code>COUNT(*)</code>, <code>COUNT(id)</code>, <code>COUNT(score)</code>는 차례대로 얼마인가요?</p>
      <ol><li>3, 3, 1</li><li>3, 3, 2</li><li>3, 2, 2</li><li>3, 3, 3</li></ol>
      <details><summary>2번 정답과 풀이</summary><p><strong>② 3, 3, 2.</strong> 행은 3개이고 세 ID 모두 값이 있습니다. 점수 열에서는 NULL만 빠집니다. 0점도 기록된 점수이므로 0과 6, 두 값을 셉니다.</p></details>
      <h3>3. 두 표를 붙인 뒤 발표 수 세기</h3>
      <p>한 동아리에 발표 신청 2건(P1·P2)과 장비 대여 4건(R1~R4)이 있습니다. 동아리에 두 표를 각각 동아리 ID만으로 <code>LEFT JOIN</code>하고 동아리별로 묶습니다. 발표 신청 ID는 기본키입니다. <code>COUNT(p.id)</code>, <code>COUNT(DISTINCT p.id)</code>는 차례대로 얼마인가요?</p>
      <ol><li>2, 2</li><li>2, 8</li><li>8, 8</li><li>8, 2</li></ol>
      <details><summary>3번 정답과 풀이</summary><p><strong>④ 8, 2.</strong> P1이 네 대여 기록과 각각 짝을 이루고 P2도 같은 네 기록과 짝을 이룹니다. 여덟 행 모두 발표 ID가 있지만 서로 다른 ID는 P1과 P2 둘뿐입니다. 원본 신청이 8건으로 늘어난 것은 아닙니다.</p></details>
    </section>

    <aside className={styles.cta} aria-labelledby="sqld-join-practice"><h2 id="sqld-join-practice">2026년 11월 SQLD 연습문제로 이어가기</h2>
      <p>2026년 11월 SQLD 연습 세트는 회원과 주문을 <code>LEFT JOIN</code>했을 때의 행 수, 주문이 없는 회원을 찾는 조건을 묻습니다. 이 글과 숫자는 다르지만 “매칭 수와 미매칭 행을 따로 세기”라는 순서를 적용해 보세요. 회차에는 주제별 필터가 없습니다.</p>
      <ExamLink href={sqldLeftJoinPost.practicePath}>SQLD 11월 연습문제 풀기 →</ExamLink>
      <p>집계 조건이 헷갈린다면 <a href={blogPost.path}>COUNT와 NULL 복습 가이드</a>부터 확인하세요.</p>
    </aside>

    <section className={styles.sources} aria-labelledby="sqld-join-sources"><h2 id="sqld-join-sources">공식 근거와 학습 범위</h2>
      <p><a href="https://www.postgresql.org/docs/18/queries-table-expressions.html#QUERIES-JOIN">PostgreSQL 18의 조인 설명</a>은 왼쪽 외부 조인의 미매칭 행을 오른쪽 <code>NULL</code>로 확장한다고 설명합니다. 같은 문서의 <a href="https://www.postgresql.org/docs/18/queries-table-expressions.html#QUERIES-WHERE">WHERE 설명</a>은 조건 결과가 참이 아닌 행을 제외하고, 외부 조인의 <code>ON</code>과 <code>WHERE</code> 조건이 동등하지 않다는 예제를 보여줍니다.</p>
      <p><a href="https://www.postgresql.org/docs/18/sql-expressions.html#SYNTAX-AGGREGATES">PostgreSQL의 COUNT와 DISTINCT 설명</a>도 함께 참고할 수 있습니다. 이 글의 표와 확인 문제는 원리를 설명하기 위해 직접 만든 자료입니다. SQLD 공식 기출문항이나 전체 시험 범위 재현을 뜻하지 않습니다.</p>
    </section>
  </>;
}
