// 불변성(Immutability)

// 1. 불변성이란?
// 기존데이터를 직접 변경하지 않고
// 새로운 데이터를 생성하여 변경사항을 반영하는 방식

// 2. React에서 중요한 이유
// React는 useState의 이전 상태와 새로운 상태를
// Object.ts()를 사용하여 비교한다.
// 객체 내부만 변경하면 참조값이 동일하므로
// 리렌더링을 건너뛸 수 있다.

// 3. 원본 데이터를 직접 변경하는 방식
let a=[1,2,3];
let b=a;

b.push(4);

console.log(a); // [1,2,3,4]
console.log(Object.is(a,b)); //true

// 4. 불변성을 유지하는 방식

let arr1=[1,2,3];
let arr2=[...arr1,4];

console.log(arr1); // [1,2,3]
console.log(arr2); // [1,2,3,4]
console.log(Object.is(arr1,arr2)); //false

// 5. React 상태 업데이트 예시

// 잘못된 방식
// items.push(4);
// setItems(items);

// 올바른 방식
// setItems([...items,4]);

// 객체 및 배열의 비교
// === 연산자는 객체의 내부 내용이 아닌 참조값을 비교한다.
// 내부 내용이 같아도 서로 다른 객체라면 false이다.

let x=[1,2];
let y=[1,2];

console.log(x === y); // false

// 6. 학습 목적
// - 원본 데이터 변경 방지
// - React 상태 변경 원리 이해
// - 예측 가능한 상태 관리