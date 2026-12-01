# frontend-study

신입 프론트엔드 개발자로 성장하기 위해 코딩테스트 문제 풀이, JavaScript 직접 구현, 기술 면접 준비 과정을 기록하는 개인 학습 저장소입니다.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![React](https://img.shields.io/badge/React-087EA4?style=flat&logo=react&logoColor=white) ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)

| 항목 | 내용 |
| --- | --- |
| 학습 기간 | 2026.12.01 ~ 2026.12.31 |
| 주요 언어 | JavaScript, TypeScript |
| 학습 시간 | 개인 일정에 따라 자유롭게 조절 |
| 학습 목적 | 프론트엔드 코딩테스트 및 기술 면접 대비 |
| 학습 방식 | 월간 목표 기반의 자율 학습 |

## 목차

- [프로젝트 소개](#introduction)
- [한 달 학습 목표](#goals)
- [한 달 학습 로드맵](#roadmap)
- [학습 진도 관리](#weekly-plan)
- [상황별 하루 학습 루틴](#daily-routine)
- [분야별 학습 방법](#study-methods)
- [실무형 구현 과제](#practical)
- [학습 기록 관리 방법](#study-records)
- [Git 커밋 컨벤션](#commits)
- [학습 운영 원칙](#study-rules)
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

월간 목표를 기준으로 학습 분야와 분량을 개인 일정과 이해도에 맞춰 정한다.

<a name="goals"></a>

## 한 달 학습 목표

- [ ] 프로그래머스 Lv.1 문제 30개
- [ ] 프로그래머스 Lv.2 문제 15개
- [ ] JavaScript 직접 구현 문제 15개
- [ ] 프론트엔드 CS 개념 30개 정리
- [ ] 실무형 기능 구현 3개
- [ ] 모의 코딩테스트 4회
- [ ] 학습 회고 4회
- [ ] 월간 학습 회고 1회
- [ ] 꾸준한 GitHub 학습 기록

한 달 동안 도전할 목표다. 달성 범위는 개인 일정과 이해도에 맞춰 조절한다.

<a name="roadmap"></a>

## 한 달 학습 로드맵

각 분야는 기초부터 심화 순서로 구성했다. 분야별 진도는 독립적으로 관리하고 가능한 시간에 이어서 학습한다.

<details>
<summary>알고리즘 코딩테스트</summary>

#### LEVEL 01. JavaScript 기초 및 배열

- [ ] 변수 및 자료형
- [ ] 조건문과 반복문
- [ ] 함수와 매개변수
- [x] 배열 기본 개념 ([학습 기록](./2026-12/week-01/array-basics.js))
- [x] 배열 메서드 ([실습 기록](./2026-12/week-01/array-methods.js))
- [ ] 문자열 및 문자열 메서드
- [ ] 시간복잡도 및 공간복잡도

#### LEVEL 02. 기초 자료구조 및 알고리즘

- [ ] 배열
- [ ] 문자열
- [ ] 해시
- [ ] Map
- [ ] Set
- [ ] 정렬
- [ ] 스택
- [ ] 큐

#### LEVEL 03. 심화 알고리즘

- [ ] 완전탐색
- [ ] 재귀 함수
- [ ] 순열과 조합
- [ ] DFS
- [ ] BFS
- [ ] 그리디
- [ ] 이분탐색
- [ ] 동적 계획법 기초

#### LEVEL 04. 실전 문제 풀이

- [ ] 프로그래머스 Lv.1 문제 30개
- [ ] 프로그래머스 Lv.2 문제 15개
- [ ] 시간 제한 모의 코딩테스트 4회
- [ ] 기존 오답 힌트 없이 다시 풀기

#### 추천 알고리즘 문제

| 유형 | 추천 문제 |
| --- | --- |
| 배열 | [나누어 떨어지는 숫자 배열](./2026-12/week-01/divisible-number-array.js), 제일 작은 수 제거하기, 없는 숫자 더하기 |
| 문자열 | 문자열 내 p와 y의 개수, 이상한 문자 만들기 |
| 해시 | 완주하지 못한 선수, 폰켓몬 |
| 정렬 | K번째수, 가장 큰 수 |
| 스택·큐 | 올바른 괄호, 같은 숫자는 싫어, 기능개발, 프로세스 |
| 완전탐색·조합 | 두 개 뽑아서 더하기, 모의고사, 최소직사각형 |
| DFS·BFS | 타겟 넘버, 게임 맵 최단거리, 네트워크 (도전 문제) |
| 그리디 | 체육복, 구명보트, 큰 수 만들기 |

</details>

<details>
<summary>JavaScript 직접 구현</summary>

#### LEVEL 01. 배열 및 함수

- [ ] 콜백 함수 이해
- [ ] Array.map() 직접 구현 ([구현 코드](./2026-12/week-01/myMap.js))
- [ ] Array.filter() 직접 구현
- [ ] Array.reduce() 직접 구현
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

#### JavaScript

- [ ] var, let, const
- [ ] 재선언과 재할당
- [ ] 원시 타입과 참조 타입
- [ ] 함수 스코프와 블록 스코프
- [ ] 호이스팅과 TDZ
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

이 목록은 장기 학습 범위다. 이번 달에는 관심 분야와 이해도에 맞춰 30개 이상을 골라 정리한다.

</details>

### 프론트엔드 실무형 구현

- [ ] [Todo List](#practical)
- [ ] [검색 및 자동완성](#practical)
- [ ] [페이지네이션](#practical)

**추가 도전 과제**

- [ ] 모달
- [ ] 드롭다운
- [ ] 탭 UI
- [ ] 회원가입 폼 및 유효성 검사
- [ ] 무한스크롤

[실무형 구현 과제](#practical)의 요구사항을 기준으로 진행한다.

<a name="weekly-plan"></a>

## 학습 진도 관리

- 날짜가 아닌 학습 항목의 완료 여부로 진도를 관리한다.
- 학습 분야별 진행 상황을 체크박스로 관리한다.
- 알고리즘, JavaScript, CS의 학습 순서는 각각 독립적으로 관리한다.
- 이전에 완료하지 못한 항목부터 이어서 학습한다.
- 이미 이해한 개념은 간단한 확인 후 다음 단계로 넘어갈 수 있다.
- 부족한 개념은 추가 학습 및 복습 항목으로 등록한다.
- 실제 학습한 날짜는 개별 학습 기록에 작성한다.

### 월간 목표 달성 현황

12월 학습 기록에서 확인한 완료 건수만 반영한다. 진행률은 완료 건수를 목표 건수로 나눈 뒤 100을 곱해 계산한다. [기존 배열 풀이](./2026-12/week-01/divisible-number-array.js)는 학습일을 확인할 수 있어야 12월 실적에 포함한다.

| 학습 분야 | 목표 | 완료 | 진행률 |
| --- | --- | --- | --- |
| 알고리즘 Lv.1 | 30문제 | 0 | 0% |
| 알고리즘 Lv.2 | 15문제 | 0 | 0% |
| JavaScript 구현 | 15개 | 0 | 0% |
| CS | 30개 | 0 | 0% |
| 실무 구현 | 3개 | 0 | 0% |
| 모의 코딩테스트 | 4회 | 0 | 0% |
| 학습 회고 | 4회 | 0 | 0% |
| 월간 학습 회고 | 1회 | 0 | 0% |

<a name="daily-routine"></a>

## 상황별 하루 학습 루틴

하루 학습 시간을 고정하지 않고 개인 일정에 따라 다음 학습 방식을 선택한다.

| 학습 가능 시간 | 학습 방식 |
|---|---|
| 휴식일 | 학습하지 않아도 됨 |
| 30분 | 이전 학습 복습 또는 핵심 개념 학습 |
| 1시간 | 한 분야 집중 학습 |
| 2시간 | 개념 학습, 문제 풀이 또는 구현, 기록 |
| 3~4시간 | 2~3개 분야 학습 및 복습 |
| 5시간 이상 | 집중 학습, 실무 구현, 모의 코딩테스트 등 |

학습할 수 있는 시간이 길어도 이해도에 맞춰 학습량을 조절한다.

휴식일 이후에는 가능한 날에 이어서 학습한다.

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
8. 오답과 힌트를 사용한 문제는 1일 후, 3일 후, 7일 후 복습을 권장하며 일정에 따라 조정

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

월간 실무 구현 목표는 아래 세 과제를 기준으로 한다.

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

- 같은 주에 작성한 풀이와 구현 코드는 월별 폴더 아래 해당 주차에 함께 둔다.
- 학습한 날짜와 내용은 주차별 `README.md` 한 곳에 적는다. 알고리즘, JavaScript, CS, 실무 구현 중 공부한 항목만 기록하고, 배운 점과 부족한 부분·복습할 내용을 짧게 남긴다.
- 알고리즘 풀이 결과는 독립 해결, 힌트 사용 후 해결, 정답 참고 후 해결, 미해결 중 해당하는 상태를 기록한다.
- 길게 정리할 기술 개념이 있을 때는 같은 주차 폴더에 별도의 Markdown 파일을 둘 수 있다.
- 회고는 해당 주차 README에 이어서 쓴다. 월간 회고는 마지막으로 기록한 주차 README에 덧붙인다.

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

## 학습 운영 원칙

- 학습 지도 및 개념 설명은 ChatGPT를 활용한다.
- 실제 코드 작성과 문제 풀이는 학습자가 직접 수행하며, AI는 힌트와 설명을 제공한다.
- Codex는 학습 환경 관리, 코드 리뷰, 테스트 및 학습 기록 관리를 보조한다.
- 학습량보다 실제 이해도와 독립적인 문제 해결 능력을 우선한다.
- 월간 목표를 유지하되 하루 학습량은 유연하게 조절한다.
- 개인 일정이 있는 날에는 자유롭게 휴식한다.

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

주차는 파일을 모아 두는 기준이다. 해당 주에 진도를 맞출 필요 없이 개인 일정에 따라 이어서 공부한다.

```text
frontend-study/
├── README.md
├── 2026-12/
│   ├── week-01/
│   │   ├── README.md
│   │   ├── divisible-number-array.js
│   │   ├── myMap.js
│   │   ├── array-basics.js
│   │   └── array-methods.js
│   ├── week-02/
│   ├── week-03/
│   ├── week-04/
│   └── week-05/
└── .gitignore
```

[12월 학습 폴더](./2026-12/) · [1주 차 기록](./2026-12/week-01/README.md)

이후 주차 폴더에는 Git에서 빈 폴더를 유지하기 위한 `.gitkeep`이 있다. 학습을 기록할 때 주차 README를 추가한다.
