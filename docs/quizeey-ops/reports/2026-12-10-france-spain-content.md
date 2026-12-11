# 프랑스·스페인 장기체류와 시민권 연습

## 선정과 범위

[OECD 2026 이민 전망](https://www.oecd.org/en/publications/international-migration-outlook-2026_a9eab36b-en/full-report/recent-developments-in-international-migration-movements-and-labour-market-inclusion-of-immigrants_a8f69192.html)의 2025년 영구 이민 유형 유입은 스페인 460,500명, 프랑스 333,700명이다. 사이트의 해당 국가·검색어·페이지별 수요는 아직 미측정이다. 국가별 원본 20문항과 한·영 가이드를 기존 카탈로그와 블로그에 추가했다.

## 독립 검수

별도 검수자가 40개 문항의 두 언어 질문, 정답, 오답 해설과 가이드의 두 언어를 공식 원문과 대조했다. 자료 확인일은 2026-12-10이다. 두 문항 파일은 끝의 빈 줄 한 줄만 제거한 뒤 검수자가 최종 Git 객체를 다시 확인했다. 영문과 국문은 각각 동일한 문항 및 정답 ID를 사용한다. 문항별 출처와 모든 선택지의 해설은 데이터에 연결했다.

- 프랑스 275. EU 장기거주, 법령에 의한 귀화와 시민시험, 헌법·시민 지식. [공공서비스 장기거주](https://www.service-public.gouv.fr/particuliers/vosdroits/F17359) · [귀화용 시민시험](https://www.service-public.gouv.fr/particuliers/vosdroits/F39426). 검수 Git 객체 `3fbcf8d3e6318ee9d071ad4d68a8498586db7e42`.
- 스페인 276. 국내·EU 장기거주, 거주에 의한 국적 취득, CCSE·DELE와 시민 지식. [이민부 장기거주](https://www.inclusion.gob.es/web/migraciones/w/49.-autorizacion-de-residencia-de-larga-duracion-nacional) · [민법 제22조](https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#a22) · [세르반테스 문화원 CCSE](https://cervantes.org/es/examenes/ccse). 검수 Git 객체 `073d98b0079f324a5eb5d9c5d46e52f279326d25`.
- 가이드는 프랑스의 체류용·귀화용 시험과 스페인의 장기체류·국적 신청 절차 및 언어 증명을 구분한다. 검수 Git 객체 `ff9d80ea7255cce82b5cc5a30d089ce889751ef1`.

## 출시와 관측

독립 검수와 로컬 검증을 완료했다. 타입·린트·단위 195개·빌드를 통과했다. DB/Auth를 켠 최초 브라우저 검사에서 198/199개가 통과했다. 최종 소스 재빌드에서 기존 한·영 키보드 경로와 신규 한·영 4개 진입 경로를 각각 3회 반복해 총 18개 모두 통과했다. 최종 콘텐츠의 집중 단위 검사 15개와 모의 광고 검사 7개도 통과했다. 운영 반영과 실제 URL 확인은 일지 및 비공개 배포 영수증에 기록한다. 다음 완전한 날부터 28일간 언어 및 URL별로 GSC 노출·클릭을 집계한다. 경로별 첫 답안의 수신이 검증된 경우 GA4에서 별도 확인한다.
