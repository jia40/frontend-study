# frontend-study

신입 프론트엔드 개발자로 성장하기 위해 코딩테스트 문제 풀이, JavaScript 직접 구현, 기술 면접 준비 과정을 매일 기록하는 개인 학습 저장소입니다.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=flat&logo=react&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)

| 항목 | 내용 |
| --- | --- |
| 학습 기간 | 2026.11.30 ~ 2026.12.27 (4주) |
| 주요 언어 | JavaScript, TypeScript |
| 학습 시간 | 하루 2시간 |
| 학습 목적 | 프론트엔드 코딩테스트 및 기술 면접 대비 |

## 목차

- [프로젝트 소개](#introduction)
- [한 달 학습 목표](#goals)
- [한 달 학습 로드맵](#roadmap)
- [주차별 상세 학습 계획](#weekly-plan)
- [하루 학습 루틴](#daily-routine)
- [분야별 학습 방법](#study-methods)
- [실무형 구현 과제](#practical)
- [학습 기록 관리 방법](#study-records)
- [Git 커밋 컨벤션](#commits)
- [학습 규칙](#study-rules)
- [추천 학습 자료](#resources)
- [디렉터리 구조](#directory-structure)

<a name="introduction"></a>

## 프로젝트 소개

- AI 도움 없이 스스로 코드를 작성하는 능력 향상
- 자료구조 및 알고리즘 문제 해결 능력 향상
- JavaScript 내부 동작 원리 이해
- 프론트엔드 실무 기능 구현 능력 향상
- 프론트엔드 기술 면접 대비
- 꾸준한 학습 및 GitHub 기록 습관 형성

<a name="goals"></a>

## 한 달 학습 목표

- [ ] 프로그래머스 Lv.1 문제 30개
- [ ] 프로그래머스 Lv.2 문제 15개
- [ ] JavaScript 직접 구현 문제 15개
- [ ] 프론트엔드 CS 개념 30개 정리
- [ ] 실무형 기능 구현 3개
- [ ] 모의 코딩테스트 4회
- [ ] 주간 학습 회고 4회
- [ ] 28일간 꾸준한 GitHub 학습 기록

문제 개수보다 실제 이해도와 독립적인 문제 해결 능력을 우선한다.

<a name="roadmap"></a>

## 한 달 학습 로드맵

| 주차 | 기간 | 알고리즘 | JavaScript 구현 | 기술 개념 |
|---|---|---|---|---|
| 1주 차 | 11/30 ~ 12/06 | 배열, 문자열, 해시 | 배열 메서드 | JavaScript 기초 |
| 2주 차 | 12/07 ~ 12/13 | 정렬, 스택, 큐, 완전탐색 | 클로저, 객체, 재귀 | React, TypeScript |
| 3주 차 | 12/14 ~ 12/20 | DFS, BFS, 그리디 | Promise, Debounce, Throttle | Next.js, 브라우저, 네트워크 |
| 4주 차 | 12/21 ~ 12/27 | 이분탐색, 종합 문제 풀이 | API 연동, 실무 구현 | 보안, 성능 최적화, 기술 면접 |

<a name="weekly-plan"></a>

## 주차별 상세 학습 계획

<details>
<summary>WEEK 01 — JavaScript 기초 및 알고리즘 입문 (2026.11.30 ~ 2026.12.06)</summary>

| 요일 | 알고리즘 (60분) | JS 구현 (30분) | CS (30분) |
|---|---|---|---|
| 월 | 배열 Lv.1 | map 구현 | var, let, const |
| 화 | 문자열 Lv.1 | filter 구현 | 호이스팅 |
| 수 | 배열 및 문자열 | reduce 구현 | 스코프 |
| 목 | 해시 Lv.1 | 중복 제거 | 클로저 |
| 금 | Map, Set | 데이터 그룹화 | this |
| 토 | 모의 코딩테스트 | 배열 메서드 복습 | 실행 컨텍스트 |
| 일 | 오답 다시 풀기 | 구현 복습 | 주간 회고 |

**추천 알고리즘 문제**

- 나누어 떨어지는 숫자 배열
- 제일 작은 수 제거하기
- 문자열 내 p와 y의 개수
- 이상한 문자 만들기
- 없는 숫자 더하기
- 완주하지 못한 선수
- 폰켓몬
- 두 개 뽑아서 더하기

**학습 목표**  
JavaScript 기본 문법과 배열 메서드를 AI나 검색 없이 활용할 수 있도록 한다.

**일별 학습 완료**

- [ ] 11/30 (월)
- [ ] 12/01 (화)
- [ ] 12/02 (수)
- [ ] 12/03 (목)
- [ ] 12/04 (금)
- [ ] 12/05 (토)
- [ ] 12/06 (일)

</details>

<details>
<summary>WEEK 02 — 자료구조 및 React 핵심 개념 (2026.12.07 ~ 2026.12.13)</summary>

| 요일 | 알고리즘 (60분) | JS 구현 (30분) | CS (30분) |
|---|---|---|---|
| 월 | 정렬 Lv.1 | 클로저 카운터 | React 렌더링 |
| 화 | 정렬 Lv.2 | 얕은 복사, 깊은 복사 | Virtual DOM |
| 수 | 스택 | 스택 직접 구현 | useState |
| 목 | 큐 | 큐 직접 구현 | useEffect |
| 금 | 완전탐색 | 중첩 배열 평탄화 | useMemo, useCallback |
| 토 | 모의 코딩테스트 | Todo List 구현 | type, interface |
| 일 | 오답 다시 풀기 | Todo List 완성 | Generic, 주간 회고 |

**추천 알고리즘 문제**

- K번째수
- 가장 큰 수
- 올바른 괄호
- 같은 숫자는 싫어
- 기능개발
- 프로세스
- 모의고사
- 최소직사각형

**학습 목표**  
자료구조의 특징을 이해하고 React의 상태 변경과 렌더링 원리를 설명할 수 있도록 한다.

**일별 학습 완료**

- [ ] 12/07 (월)
- [ ] 12/08 (화)
- [ ] 12/09 (수)
- [ ] 12/10 (목)
- [ ] 12/11 (금)
- [ ] 12/12 (토)
- [ ] 12/13 (일)

</details>

<details>
<summary>WEEK 03 — 비동기 처리 및 웹 동작 원리 (2026.12.14 ~ 2026.12.20)</summary>

| 요일 | 알고리즘 (60분) | JS 구현 (30분) | CS (30분) |
|---|---|---|---|
| 월 | 재귀 기초 | Promise 실습 | 이벤트 루프 |
| 화 | DFS | Promise.all 구현 | 동기와 비동기 |
| 수 | BFS | Debounce 구현 | 브라우저 렌더링 |
| 목 | DFS, BFS | Throttle 구현 | Reflow, Repaint |
| 금 | 그리디 | API 요청 및 취소 | HTTP, HTTPS |
| 토 | 모의 코딩테스트 | 검색 자동완성 구현 | SSR, CSR, SSG, ISR |
| 일 | 오답 다시 풀기 | 검색 기능 개선 | Hydration, 주간 회고 |

**추천 알고리즘 문제**

- 타겟 넘버
- 게임 맵 최단거리
- 네트워크 (도전 문제)
- 체육복
- 구명보트
- 큰 수 만들기

**학습 목표**  
비동기 처리 및 브라우저 동작 원리를 이해하고 API 요청 최적화 기능을 직접 구현한다.

**일별 학습 완료**

- [ ] 12/14 (월)
- [ ] 12/15 (화)
- [ ] 12/16 (수)
- [ ] 12/17 (목)
- [ ] 12/18 (금)
- [ ] 12/19 (토)
- [ ] 12/20 (일)

</details>

<details>
<summary>WEEK 04 — 실전 코딩테스트 및 기술 면접 (2026.12.21 ~ 2026.12.27)</summary>

| 요일 | 알고리즘 (60분) | JS 구현 (30분) | CS (30분) |
|---|---|---|---|
| 월 | 이분탐색 기초 | 이벤트 위임 | Cookie, Session |
| 화 | 이분탐색 문제 | DOM 조작 | JWT |
| 수 | 해시, 정렬 복습 | API 데이터 가공 | XSS, CSRF |
| 목 | 스택, 큐 복습 | 페이지네이션 구현 | CORS |
| 금 | DFS, BFS 복습 | 페이지네이션 개선 | WebSocket, REST API |
| 토 | 실전 모의 코딩테스트 | 실무 구현 테스트 | 성능 최적화 |
| 일 | 전체 오답 복습 | 코드 리팩토링 | 기술 모의 면접 및 회고 |

**학습 목표**  
제한 시간 내 문제 해결 능력을 향상하고 기술의 동작 원리와 선택 이유를 설명할 수 있도록 한다.

각 주차별 상세 학습 계획에는 완료 여부를 표시할 수 있는 체크박스를 추가해 줘.

**일별 학습 완료**

- [ ] 12/21 (월)
- [ ] 12/22 (화)
- [ ] 12/23 (수)
- [ ] 12/24 (목)
- [ ] 12/25 (금)
- [ ] 12/26 (토)
- [ ] 12/27 (일)

</details>

<a name="daily-routine"></a>

## 하루 학습 루틴

하루 120분을 기준으로 한다.

| 학습 분야 | 시간 | 비율 |
|---|---|---|
| 알고리즘 | 60분 | 50% |
| JavaScript 직접 구현 | 30분 | 25% |
| 프론트엔드 CS | 30분 | 25% |

**세부 루틴**

| 소요 시간 | 학습 내용 |
|---|---|
| 10분 | 이전 학습 및 오답 복습 |
| 35분 | 알고리즘 문제 풀이 |
| 15분 | 풀이 분석 및 시간복잡도 정리 |
| 10분 | JavaScript 개념 이해 |
| 15분 | JavaScript 직접 구현 |
| 5분 | 구현 코드 테스트 및 기록 |
| 15분 | 프론트엔드 기술 개념 학습 |
| 10분 | 학습 내용을 말로 설명하는 면접 연습 |
| 5분 | 학습 정리 및 GitHub 커밋 |

<a name="study-methods"></a>

## 분야별 학습 방법

### 알고리즘

1. 문제의 입력값, 출력값, 제한사항 확인
2. 사용할 자료구조 및 알고리즘 결정
3. 최소 20분 이상 스스로 문제 해결 시도
4. 해결하지 못했다면 정답보다 힌트를 먼저 확인
5. 자신의 풀이와 다른 풀이 비교
6. 시간복잡도 및 공간복잡도 분석
7. 오답 원인과 배운 점 기록
8. 다음 날, 3일 후, 7일 후 복습

### JavaScript 직접 구현

1. 개념 및 기본 사용법 학습
2. 라이브러리 없이 직접 구현
3. 정상 입력 및 예외 상황 테스트
4. 구현 코드 개선
5. 실제 프론트엔드 적용 사례 확인
6. 동작 원리를 자신의 말로 설명

### 프론트엔드 CS

모든 개념을 다음 질문에 답할 수 있도록 학습한다.

- 무엇인가?
- 왜 사용하는가?
- 어떻게 동작하는가?
- 어떤 장점과 단점이 있는가?
- 사용 시 주의사항은 무엇인가?
- 실제 프로젝트에서는 어떻게 활용하는가?
- 면접에서 어떻게 설명할 것인가?

<a name="practical"></a>

## 실무형 구현 과제

### Todo List

- [ ] 할 일 추가
- [ ] 할 일 삭제
- [ ] 할 일 수정
- [ ] 완료 상태 변경
- [ ] 완료 여부 필터링
- [ ] localStorage 데이터 유지

### 검색 및 자동완성

- [ ] 검색어 입력 처리
- [ ] 검색 결과 필터링
- [ ] Debounce 적용
- [ ] API 연동
- [ ] 로딩 및 에러 상태 처리
- [ ] 이전 요청 취소

### 페이지네이션

- [ ] API 데이터 조회
- [ ] 페이지별 데이터 출력
- [ ] 이전 및 다음 페이지 이동
- [ ] 페이지 번호 표시
- [ ] 로딩 및 에러 상태 처리
- [ ] 빈 데이터 예외 처리

실무형 구현 과제는 가능하면 Vanilla JavaScript로 먼저 구현하고, 이후 필요에 따라 React로 구현하며 차이를 비교한다.

<a name="study-records"></a>

## 학습 기록 관리 방법

알고리즘은 문제별 디렉터리를 생성하고 풀이 코드와 README.md를 함께 관리한다.

예시:

```
algorithm/array/divisible-number-array/
├── solution.js
└── README.md
```

JavaScript 구현 학습 예시:

```
javascript/debounce/
├── debounce.js
├── debounce.test.js
└── README.md
```

CS 개념 학습 예시:

```
cs/react/
├── rendering.md
├── useState.md
└── useEffect.md
```

실무형 구현 예시:

```
practical/todo-list/
├── index.html
├── style.css
├── script.js
└── README.md
```

[학습 기록용 템플릿](./templates/)을 복사해 사용합니다. 주간 회고는 [회고 파일](./review/)에 작성합니다.

<a name="commits"></a>

## Git 커밋 컨벤션

| Type | 설명 | 예시 |
|---|---|---|
| solve | 알고리즘 문제 풀이 | solve: 완주하지 못한 선수 |
| feat | JavaScript 및 실무 기능 구현 | feat: debounce 함수 구현 |
| docs | 기술 개념 및 학습 내용 정리 | docs: React 렌더링 원리 정리 |
| refactor | 기존 코드 개선 | refactor: 배열 탐색 로직 개선 |
| fix | 잘못된 코드 수정 | fix: 스택 문제 예외 처리 |
| test | 테스트 코드 작성 | test: Promise.all 테스트 추가 |
| review | 학습 복습 및 회고 | review: 1주차 학습 회고 |
| chore | 학습 환경 설정 | chore: 초기 디렉터리 구조 설정 |

커밋 메시지는 변경 목적을 명확하게 작성하며, 서로 다른 학습 분야는 가능하면 별도의 커밋으로 관리한다.

<a name="study-rules"></a>

## 학습 규칙

- 새로운 문제는 최소 20분 이상 스스로 고민한다.
- AI는 정답 생성보다는 힌트, 개념 설명, 코드 리뷰에 활용한다.
- 정답을 맞혔더라도 동작 원리를 설명할 수 있어야 한다.
- 복사한 코드가 아닌 이해한 코드를 기록한다.
- 오답은 다음 날, 3일 후, 7일 후 복습한다.
- 기술 개념은 공식 문서를 우선 참고한다.
- 학습 기록은 자신의 말로 작성한다.
- 시간이 부족한 날은 최소 30분 학습을 진행한다.
- 단순한 잔디 채우기보다 실제 학습 결과를 기록한다.

<a name="resources"></a>

## 추천 학습 자료

### 알고리즘

- [프로그래머스](https://school.programmers.co.kr/learn/challenges)
- [백준](https://www.acmicpc.net/)

### JavaScript

- [MDN](https://developer.mozilla.org/ko/)
- [모던 JavaScript 튜토리얼](https://ko.javascript.info/)
- [BigFrontend](https://bigfrontend.dev/)
- [GreatFrontEnd](https://www.greatfrontend.com/)
- [JavaScript30](https://javascript30.com/)

### 프론트엔드 기술

- [React](https://ko.react.dev/)
- [Next.js](https://nextjs.org/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Front-end Developer Interview Questions](https://github.com/h5bp/Front-end-Developer-Interview-Questions)

### 실무 구현

- [Frontend Mentor](https://www.frontendmentor.io/)

<a name="directory-structure"></a>

## 디렉터리 구조

| 경로 | 기록 내용 |
| --- | --- |
| [algorithm](./algorithm/) | 알고리즘 문제 풀이와 오답 |
| [javascript](./javascript/) | JavaScript 동작 원리와 직접 구현 |
| [practical](./practical/) | 프론트엔드 실무형 기능 구현 |
| [cs](./cs/) | 기술 개념과 예상 면접 질문 |
| [review](./review/) | 주간 학습 회고 |
| [templates](./templates/) | 학습 기록용 Markdown 템플릿 |

```text
frontend-study/
├── algorithm/
│   ├── array/
│   ├── string/
│   ├── hash/
│   ├── sort/
│   ├── stack-queue/
│   ├── brute-force/
│   ├── dfs-bfs/
│   ├── greedy/
│   └── binary-search/
├── javascript/
│   ├── array-methods/
│   ├── object/
│   ├── closure/
│   ├── recursion/
│   ├── promise/
│   ├── debounce/
│   ├── throttle/
│   └── dom/
├── practical/
│   ├── todo-list/
│   ├── search/
│   └── pagination/
├── cs/
│   ├── javascript/
│   ├── typescript/
│   ├── react/
│   ├── nextjs/
│   ├── browser/
│   ├── network/
│   ├── security/
│   ├── state-management/
│   ├── performance/
│   ├── testing/
│   └── html-css/
├── review/
│   ├── week-01.md
│   ├── week-02.md
│   ├── week-03.md
│   └── week-04.md
├── templates/
│   ├── algorithm.md
│   ├── javascript.md
│   ├── practical.md
│   ├── cs.md
│   └── weekly-review.md
├── .gitignore
└── README.md
```
