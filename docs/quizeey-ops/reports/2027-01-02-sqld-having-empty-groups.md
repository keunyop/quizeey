# SQLD: 미기록 점수와 빈 집계의 경계

기존 [WHERE·HAVING 안내](https://quizeey.com/blog/sqld-where-having-group-by#having-empty-groups)에 채점하지 않는 원본 응용 문제 세 개를 추가하는 변경이다. 기존 결제 주문 예시와 채점 세트는 유지한다. 성적·응시자 정보가 아닌 자체 합성 자료를 사용했다.

| 문제 | 구분 | 독립 풀이 및 PostgreSQL 결과 |
| --- | --- | --- |
| 1 | AVG에서 NULL을 제외하는 것과 집계 전에 0을 대입하는 것 | ② A / 없음 |
| 2 | CASE의 ELSE가 생략된 조건부 COUNT에서 제외되는 값 | ④ B와 C |
| 3 | 빈 입력의 전체 집계와 키별 집계 | ① 값이 0인 한 행 / 0행 |

기술 근거: PostgreSQL 18 [GROUP BY와 HAVING](https://www.postgresql.org/docs/18/queries-table-expressions.html#QUERIES-GROUP), [AVG와 COUNT](https://www.postgresql.org/docs/18/functions-aggregate.html), [CASE와 COALESCE](https://www.postgresql.org/docs/18/functions-conditional.html). 답안을 공유하기 전 별도 검수자가 문제와 선택지로 세 답을 구했다. 같은 8행에 대해 격리 DB의 다섯 쿼리가 차례로 A 한 행, 0행, B·C 두 행, 값 0 한 행, 0행을 반환했다.

[실제 11월 채점 연습](https://quizeey.com/sqlp-developer?verNbr=202611)은 20문제 그대로다. 글의 정답 펼치기는 제출로 계측하지 않는다. 학습 성과는 해당 글의 한국 검색 유입과 SQLD 채점 세트 첫 제출을 분리해 비교해야 한다. 연결해 관측하지 못한 방문과 제출 건수를 직접 나누지 않는다. 홈의 시험 탐색·계측도 최근 변경되어 전후 차이의 원인을 하나로 단정할 수 없다.

[1월 2일 운영 기록](../journal/2027-01-02.md)
