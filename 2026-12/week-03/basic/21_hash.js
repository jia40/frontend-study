// 해시 (Hash)와 해시 테이블 (Hash Table)

// 1. 해시
// - 특정 입력값을 해시 함수를 통해 해시값으로 변환하는 방식

// 2. 해시 함수
// - 입력값을 해시값으로 변환하는 함수
// - 해시테이블에서는 해시값을 이용하여 데이터를 저장할 위치를 결정할 수 있다.

// 3. 해시 테이블
// - key를 이용하여 데이터를 효율적으로 저장하고 검색하는 자료구조

// 일반적인 해시 테이블의 평균 시간복잡도:
// 삽입: O(1)
// 검색: O(1)
// 삭제: O(1)

// 해시 충돌이 심할 경우 성능이 저하될 수 있다.

// 4. 해시 충돌(Hash Collision)
// - 서로 다른 Key가 동일한 해시값을 가지거나 동일한 저장위치에 배정되는 현상

// 해결방법
// - 체이닝: 같은 위치에 여러 데이터를 연결하여 저장
// - 계방 주소법: 다른 빈 저장 위치를 찾아 저장

// 개방 주소법의 대표적인 방식: 선형 조사법, 제곱 조사법, 이중 해싱

// 5. JavaScript Map 활용
const scores = new Map();

scores.set("Kim",90);
scores.set("Lee",80);
scores.set("Park",95);

console.log(scores.get("Kim")); // 90
console.log(scores.get("Lee")); // true
console.log(scores.get("Choi")); // false

// 기존 값 수정
scores.set("Kim",100);
console.log(scores.get("Kim")); // 100

// 6. JavaScript Set 활용
const users = new Set(["Kim", "Lee", "Park"]);

console.log(users.has("Kim")); // true
console.log(users.has("Choi")); // false

// Map: Key와 Value를 저장
// Set: 중복되지 않는 값을 저장

// JavaScript 명세는 Map과 Set의 내부 구현을
// 특정 해시 테이블 방식으로 강제하지 않는다.

 // 7. 활용상황
 // - 중복제거, 데이터 존재 여부 확인, 빈도수 계산
 // - 사용자 ID 별 데이터 관리, 빠른 데이터 검색