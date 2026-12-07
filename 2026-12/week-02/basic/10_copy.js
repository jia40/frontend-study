// 얕은 복사와 깊은 복사
//1. 일반 할당
// 객체 자체가 아닌 참조값을 복사한다.
let a= [1,2,3];
let b=a;

b.push(4);

console.log(a);
console.log(b);

// 2. 얕은 복사(Shallow Copy)
// 바깥 객체는 새롭게 생성한다.
// 내부에 중첩된 객체의 참조값은 그대로 복사한다.
// 대표적인 방법: 스프레드 연산자(...)

let arr1=[[1,2],3];
let arr2=[...arr1];

arr2[0].push(4);

console.log(arr1); // [[1,2,4],3]
console.log(arr2); // [[1,2,4],3]

// 3. 깊은 복사(Deep Copy)
// 중첩된 객체와 배열까지 복사
// 대표적인 방법: structuredClone()

let arr3 = [[1,2],3];
let arr4=structuredClone(arr3);

arr4[0].push(4);

console.log(arr3); // [[1, 2], 3]
console.log(arr4); // [[1, 2, 4], 3]

// 학습 목적
// - 원본 데이터의 의도하지 않은 변경 방지
// - 객체와 배열의 복사 방식 이해
// - React의 상태 관리 및 불변성 이해