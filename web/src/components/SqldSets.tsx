import { authoredSetSummaries, isAuthoredVersion } from '@/lib/authored-practice';
import { sqldHavingPost, sqldLeftJoinPost, sqldNotInPost, sqldUnionPost } from '@/lib/blog';
import type { StudyVersion } from '@/server/study-store';

const guides = [
  [sqldLeftJoinPost, 'LEFT JOIN에서 ON과 WHERE 비교하기'],
  [sqldHavingPost, 'WHERE와 HAVING으로 걸러낼 대상 고르기'],
  [sqldNotInPost, 'NOT IN에 NULL이 있을 때 결과 확인하기'],
  [sqldUnionPost, 'UNION과 UNION ALL의 결과 행 수 세기'],
] as const;

export function SqldSets({ versions }: { versions: StudyVersion[] }) {
  const archive = versions.filter(v => v.number > 0 && !isAuthoredVersion(v.number));
  const monthly = authoredSetSummaries('5', 'ko');
  return <section className="legacy-links sqld-sets" id="sqld-sets" tabIndex={-1} aria-label="SQLD 문제 선택">
    {archive.length > 0 && <nav aria-labelledby="sqld-archive">
      <h2 id="sqld-archive">SQLD 기출문제 회차별 풀이</h2>
      <p>각 회차의 일부 문항만 풀 수 있습니다. 해설이 없는 문항도 있습니다.</p>
      <ul>{archive.map(set => <li key={set.id}>
        <a href={`/sqlp-developer?verNbr=${set.number}`} data-google-vignette="false">{set.name}</a>
      </li>)}</ul>
    </nav>}
    <nav aria-label="월별 연습문제">
      <h2>해설이 있는 SQLD 연습문제</h2>
      <p>Quizeey가 직접 만든 문제입니다. 답을 제출한 뒤 해설을 읽고 틀린 문제만 다시 풀어보세요.</p>
      <ul>{monthly.map(set => <li key={set.version}>
        <a href={`/sqlp-developer?verNbr=${set.version}`} data-google-vignette="false">{set.name} 연습문제 {set.count}개</a>
      </li>)}</ul>
    </nav>
    <nav aria-labelledby="sqld-guides">
      <h2 id="sqld-guides">SQL 예제로 복습하기</h2>
      <ul>{guides.map(([post, label]) => <li key={post.path}>
        <a href={post.path} data-google-vignette="false">{label}</a>
      </li>)}</ul>
    </nav>
  </section>;
}
