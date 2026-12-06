# frontend-study

프론트엔드 코딩테스트, JavaScript 직접 구현과 기술 면접 준비를 기록하는 개인 학습 저장소입니다.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=flat&logo=react&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)

## 목차

- [학습 목적 및 운영 방향](#introduction)
- [월간 학습 목표 및 진행 현황](#goals)
- [분야별 학습 로드맵](#roadmap)
- [분야별 학습 방법](#study-methods)
- [힌트 및 이해도 평가 기준](#hint-levels)
- [학습 기록 관리](#study-records)
- [디렉터리 구조](#directory-structure)
- [추천 학습 자료](#resources)

<a name="introduction"></a>

## 학습 목적 및 운영 방향

신입 프론트엔드 개발자로서 AI의 정답에 의존하지 않고 문제를 해결하고 코드를 작성하는 능력을 기른다. JavaScript 동작 원리, 자료구조와 알고리즘, 프론트엔드 CS와 기술 면접, 실무 기능 구현을 공부한다.

- ChatGPT는 개념 설명, 단계별 힌트, 이해도 확인과 코드 리뷰를 돕는다. Codex는 저장소 관리, 코드 검토, 테스트와 학습 기록을 돕는다.
- 개인 일정과 이해도에 맞춰 현재 단계에서 이어서 학습한다. 가능한 날에는 프로그래머스 한 문제를 충분히 이해하는 데 집중하고, 일정에 따라 쉬거나 다른 분야를 공부한다.
- 이미 이해한 개념은 짧게 확인하고 부족한 부분을 복습한다. 학습량보다 이해도와 독립 구현 능력을 우선한다.

<a name="goals"></a>

## 월간 학습 목표 및 진행 현황

**학습 기간** 2026.12.01 ~ 2026.12.31 · **집계 기준일** 2026.12.06

월간 수치는 도전 목표다. 집계는 [1주 차 회고](./2026-12/week-01/README.md), 12월 Git 기록과 실제 파일을 기준으로 한다. 날짜별 학습일은 일부 기록에서 확인되지 않아, 회고에 적힌 항목 중 12월 커밋으로도 확인되는 성과를 반영했다. 완료 0건은 저장소에서 확인된 완료 기록이 없다는 뜻이다.

| 학습 분야 | 월간 목표 | 현재 완료 | 진행률 |
| --- | ---: | ---: | ---: |
| 프로그래머스 Lv.1 | 30문제 | 4 | 13.3% |
| 프로그래머스 Lv.2 | 15문제 | 0 | 0% |
| JavaScript 직접 구현 | 15개 | 3 | 20% |
| 프론트엔드 CS | 30개 | 4 | 13.3% |
| 실무형 기능 구현 | 3개 | 0 | 0% |
| 모의 코딩테스트 | 4회 | 0 | 0% |
| 주간 학습 회고 | 4회 | 1 | 25% |
| 월간 학습 회고 | 1회 | 0 | 0% |

### 프로그래머스 Lv.1

- [나누어 떨어지는 숫자 배열](./2026-12/week-01/algorithm/01_divisible-number-array.js)
- [제일 작은 수 제거하기](./2026-12/week-01/algorithm/02_array-minnumber)
- [가운데 글자 가져오기](./2026-12/week-01/algorithm/03_medium-number.js)
- [문자열 내 p와 y의 개수](./2026-12/week-01/algorithm/04_py-count.js) · [표준 입력 재구현](./2026-12/week-01/algorithm/04_py-count-input.js)

네 문제는 학습 대화 기록에 따라 힌트 활용 후 해결로 분류한다. 같은 문제의 재구현은 한 건으로 집계하고, 누적 연산 자체 연습은 프로그래머스 문제 수에서 제외한다.

### JavaScript 직접 구현

[myMap](./2026-12/week-01/JavaScript/01_myMap.js), [myFilter](./2026-12/week-01/JavaScript/03_myFilter.js), [myReduce](./2026-12/week-01/JavaScript/07_myReduce.js) 기본 구현을 힌트 활용 후 완료했다. 다음 복습에서는 힌트 없이 다시 구현한다. `myReduce`는 초기값이 주어지는 일반 배열의 기본 동작을 다룬다.

### 프론트엔드 CS

`var`, `let`, `const` · 스코프 · 호이스팅 · TDZ를 4개 개념으로 집계한다. 재선언과 재할당 복습은 기존 개념 학습에 포함한다.

<a name="roadmap"></a>

## 분야별 학습 로드맵

### 알고리즘 코딩테스트

단계는 장기 학습 순서다. 입력 제한, 시간·공간복잡도, Node.js 표준 입력 처리는 각 단계에서 필요한 만큼 함께 본다.

| 단계 | 학습 내용 | 상태 |
| --- | --- | --- |
| 1 | JavaScript 기초, 배열·문자열, 조건문·반복문·함수, 누적 연산 | 학습 중 |
| 2 | 중첩 반복문, 완전탐색, 시뮬레이션, 순열·조합 기초 | 미진행 |
| 3 | 정렬, Map, Set, 해시 | 미진행 |
| 4 | 스택, 큐 | 미진행 |
| 5 | 투 포인터, 슬라이딩 윈도우 | 미진행 |
| 6 | 재귀, DFS, BFS | 미진행 |
| 7 | 그리디, 이분탐색 | 미진행 |
| 8 | 동적 계획법(DP) | 미진행 |
| 9 | 유형 혼합 문제, 시간 제한 모의 코딩테스트 | 미진행 |

1단계에서 배열 메서드 `map`, `filter`, `reduce`와 문자열 메서드, 입력 처리, 콜백, 합계·개수·평균 누적, 조건문을 활용한 예외 처리를 학습했다. 기존 풀이를 복습하고 힌트 없이 다시 도전한다. 다음 단계의 연습 예시는 모의고사(완전탐색), 완주하지 못한 선수(해시), 올바른 괄호(스택), 타겟 넘버(DFS·BFS)다.

<details>
<summary>JavaScript 직접 구현</summary>

#### LEVEL 01. 배열 및 함수

- [x] 콜백 함수 기초 이해
- [x] Array.map() 기본 동작 직접 구현 — 힌트 활용
- [x] Array.filter() 기본 동작 직접 구현 — 힌트 활용
- [x] Array.reduce() 기본 동작 직접 구현 — 힌트 활용
- [ ] 배열 중복 제거 구현
- [ ] 데이터 그룹화 구현

#### LEVEL 02. 객체 및 자료구조

- [ ] 클로저를 이용한 카운터 구현
- [ ] 객체의 얕은 복사와 깊은 복사 실습
- [ ] 중첩 배열 평탄화 구현
- [ ] 스택 직접 구현
- [ ] 큐 직접 구현

#### LEVEL 03. 비동기 처리 및 성능 최적화

- [ ] Promise 기본 동작 실습
- [ ] Promise.all() 직접 구현
- [ ] Debounce 직접 구현
- [ ] Throttle 직접 구현
- [ ] fetch API 요청 및 에러 처리
- [ ] AbortController를 활용한 API 요청 취소

#### LEVEL 04. 브라우저 및 DOM

- [ ] DOM 요소 조회
- [ ] DOM 요소 생성 및 삭제
- [ ] 이벤트 리스너
- [ ] 이벤트 버블링
- [ ] 이벤트 위임
- [ ] 사용자 입력 처리
- [ ] API 응답 데이터 가공

</details>

<details>
<summary>프론트엔드 CS 및 기술 면접</summary>

- **완료** · 선언 방식, 재선언·재할당, 함수·블록 스코프, 호이스팅, TDZ 개념 학습
- **복습** · 변수 재할당, 실제 코드에서의 스코프, 조건문 종료 후 실행 흐름
- **다음 학습** · 원시 타입과 참조 타입, 얕은 복사와 깊은 복사, React 상태의 불변성

체크는 개념 학습을 마쳤다는 뜻이다. 면접 답변과 코드 적용 능력은 복습에서 따로 확인한다.

#### JavaScript

- [x] var, let, const
- [x] 재선언과 재할당
- [ ] 원시 타입과 참조 타입
- [x] 함수 스코프와 블록 스코프
- [x] 호이스팅과 TDZ
- [ ] 실행 컨텍스트
- [ ] 클로저
- [ ] this
- [ ] 프로토타입
- [ ] 얕은 복사와 깊은 복사
- [ ] 동기와 비동기
- [ ] Promise
- [ ] async/await
- [ ] 이벤트 루프
- [ ] 콜 스택
- [ ] Task Queue와 Microtask Queue

#### TypeScript

- [ ] 기본 타입
- [ ] type과 interface
- [ ] Union Type과 Intersection Type
- [ ] Generic
- [ ] Utility Type
- [ ] 타입 추론
- [ ] any, unknown, never

#### React

- [ ] React의 특징
- [ ] Virtual DOM
- [ ] 렌더링 원리
- [ ] Props와 State
- [ ] 상태의 불변성
- [ ] useState
- [ ] useEffect
- [ ] useRef
- [ ] useMemo
- [ ] useCallback
- [ ] Context API
- [ ] Custom Hook
- [ ] 컴포넌트 생명주기
- [ ] Zustand
- [ ] TanStack Query

#### Next.js

- [ ] App Router
- [ ] Server Component와 Client Component
- [ ] CSR
- [ ] SSR
- [ ] SSG
- [ ] ISR
- [ ] Hydration
- [ ] 캐싱 및 데이터 페칭
- [ ] SEO
- [ ] Code Splitting

#### 브라우저

- [ ] 브라우저 렌더링 과정
- [ ] DOM과 CSSOM
- [ ] Render Tree
- [ ] Reflow와 Repaint
- [ ] LocalStorage와 SessionStorage
- [ ] 브라우저 캐싱

#### 네트워크

- [ ] HTTP와 HTTPS
- [ ] HTTP Method
- [ ] HTTP Status Code
- [ ] REST API
- [ ] DNS
- [ ] CORS
- [ ] WebSocket
- [ ] Polling과 Streaming

#### 인증 및 보안

- [ ] Cookie
- [ ] Session
- [ ] JWT
- [ ] Access Token과 Refresh Token
- [ ] HttpOnly, Secure, SameSite
- [ ] XSS
- [ ] CSRF

#### HTML/CSS

- [ ] 시맨틱 태그
- [ ] 웹 접근성
- [ ] CSS 우선순위
- [ ] Box Model
- [ ] Flexbox
- [ ] Grid
- [ ] Position
- [ ] 반응형 웹

#### 성능 최적화

- [ ] Lazy Loading
- [ ] Code Splitting
- [ ] Memoization
- [ ] Debounce와 Throttle
- [ ] 번들 크기 최적화
- [ ] 이미지 최적화
- [ ] 불필요한 리렌더링 방지
- [ ] Core Web Vitals

#### 테스트

- [ ] 단위 테스트
- [ ] 통합 테스트
- [ ] E2E 테스트
- [ ] Jest
- [ ] React Testing Library
- [ ] Playwright

</details>

### 실무형 기능 구현

- [ ] Todo List — CRUD, 필터링, localStorage
- [ ] 검색 및 자동완성 — 검색, Debounce, API 연동, 요청 취소, 상태 처리
- [ ] 페이지네이션 — API 데이터, 페이지 이동, 로딩·에러·빈 데이터 처리

Vanilla JavaScript로 기본 기능을 만든 뒤 필요에 따라 React로 확장한다. 모달, 드롭다운, 탭 UI, 회원가입 폼 유효성 검사, 무한스크롤은 추가 도전 과제다.

<a name="study-methods"></a>

## 분야별 학습 방법

강의와 개인 과외를 병행하며 개념을 익히고 직접 구현한 뒤 이해도를 확인한다.

1. 개념의 목적과 사용 상황을 익히고 쉬운 예제로 실행 흐름을 따라간다.
2. VS Code의 JavaScript 파일에 개념을 주석으로 정리하고 예제를 실행한다.
3. 문제의 입력·출력·제한사항을 확인하고 해결 순서를 한글로 설계한다.
4. 정답 코드 없이 직접 구현한다. 막히면 필요한 수준의 힌트를 단계적으로 활용한다.
5. 코드 리뷰에서 오답 원인과 실행 흐름, 정상 입력과 예외 입력을 확인한다. 필요할 때 시간·공간복잡도를 분석하고 불필요한 연산을 줄인다.
6. 확인 문제와 재구현으로 부족한 부분을 복습하고 결과를 기록한다.

직접 시도하는 시간과 복습 간격은 이해도와 일정에 맞춘다. CS는 정의, 사용 이유, 동작 원리, 주의사항, 실제 적용 사례, 면접 답변 순으로 정리하고 경험한 프로젝트가 있다면 연결한다.

<a name="hint-levels"></a>

## 힌트 및 이해도 평가 기준

| 레벨 | 도움의 범위 |
| --- | --- |
| Level 0 | 힌트 없이 독립 해결 |
| Level 1 | 문제 요구사항 및 의미 설명 |
| Level 2 | 사용할 알고리즘 방향 제시 |
| Level 3 | 문제 해결 순서 제시 |
| Level 4 | 필요한 문법 힌트 |
| Level 5 | 코드 뼈대 또는 빈칸 제공 |
| Level 6 | 정답 코드 참고 |

완료 여부와 독립 해결 여부는 각각 기록한다. 해결 상태는 **독립 해결 / 힌트 활용 후 해결 / 정답 참고 후 해결 / 미해결** 중 하나로 남긴다. 사용한 가장 높은 힌트 레벨을 확인할 수 있을 때만 숫자를 기록한다.

<a name="study-records"></a>

## 학습 기록 관리

| 위치 | 기록 내용 |
| --- | --- |
| 루트 `README.md` | 전체 학습 방향, 로드맵, 월간 진도 |
| [주차별 README 예시](./2026-12/week-01/README.md) | 학습 내용, 풀이 현황, 부족한 점, 복습과 회고 |
| [기초 개념 실습](./2026-12/week-01/basic/) | 개념 주석, 특징, 사용 목적, 주의사항, 실행 예제와 예상 결과 |
| [interview.js](./2026-12/week-01/interview.js) | 기술 면접 질문·답변, 보충 설명과 예제 |
| [알고리즘 풀이](./2026-12/week-01/algorithm/) | 문제 해결 과정과 풀이 코드 |
| [JavaScript 직접 구현](./2026-12/week-01/JavaScript/) | 메서드와 기능의 구현 코드 |

같은 주에 작성한 코드는 해당 주차에 저장하고, 주차별 README에는 그 주에 학습한 내용과 복습할 점만 모아 GitHub에 기록한다. 주차는 파일 정리 기준이다. 기록 분량과 형식은 상황에 맞춰 조절하고 월간 회고는 마지막 주차 기록에 덧붙일 수 있다.

<a name="directory-structure"></a>

## 디렉터리 구조

[2026년 12월 학습 폴더](./2026-12/)

```text
frontend-study/
├── README.md
├── 2026-12/
│   ├── week-01/
│   │   ├── README.md
│   │   ├── algorithm/
│   │   ├── basic/
│   │   ├── free/
│   │   ├── JavaScript/
│   │   └── interview.js
│   ├── week-02/
│   ├── week-03/
│   ├── week-04/
│   └── week-05/
└── .gitignore
```

<a name="resources"></a>

## 추천 학습 자료

- [프로그래머스](https://school.programmers.co.kr/learn/challenges)
- [백준](https://www.acmicpc.net/)
- [MDN](https://developer.mozilla.org/ko/)
- [모던 JavaScript 튜토리얼](https://ko.javascript.info/)
- [React](https://ko.react.dev/)
- [Next.js](https://nextjs.org/docs)
- [TypeScript](https://www.typescriptlang.org/docs/)
