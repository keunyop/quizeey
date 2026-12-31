import { cookingYieldPost, westernSaucesPost } from '@/lib/blog';
import { koreanCookingPath } from '@/lib/cooking-availability';

const exams = [
  {
    id: '14', path: koreanCookingPath, name: '한식조리기능사',
    note: '기출문제는 시험 회차에서 시험 날짜를 선택하세요. 아래 세 문제는 해설이 있는 자체 제작 연습문제입니다.',
    topics: [
      ['8300014056', '수율로 구입량 구하기'],
      ['8300014002', '재료 원가율 계산하기'],
      ['8300014014', '생닭과 익힌 음식의 교차오염 막기'],
    ],
    guide: cookingYieldPost,
  },
  {
    id: '262', path: '/craftsman-cook-western-food', name: '양식조리기능사',
    note: '이 시험의 60문제는 Quizeey가 직접 만든 필기 연습문제입니다. 한 문제를 골라 답을 제출하면 해설을 볼 수 있습니다.',
    topics: [
      ['8300262018', '루로 수프 농도 맞추기'],
      ['8300262058', '벨루테 소스의 바탕 고르기'],
      ['8300262059', '모네 소스의 재료 고르기'],
    ],
    guide: westernSaucesPost,
  },
] as const;

export function cookingExam(path: string, id?: string | null) {
  return exams.find(exam => exam.path === path && exam.id === id);
}

export function CookingTopics({ exam }: { exam: typeof exams[number] }) {
  return <nav className="legacy-links cooking-topics" id="cooking-topics" aria-labelledby="cooking-topics-title" tabIndex={-1}>
    <h2 id="cooking-topics-title">{exam.name} 필기 · 주제별 한 문제</h2>
    <p>{exam.note}</p>
    <ul>{exam.topics.map(([id, label]) => <li key={id}>
      <a href={`${exam.path}?questId=${id}&verNbr=202611`} data-google-vignette="false">{label}</a>
    </li>)}</ul>
    <a href={exam.guide.path} data-google-vignette="false">{exam.guide.title}</a>
  </nav>;
}
