// 원시타입과 참조 타입

//+ 원시값은 실제 값 저장
//+ 참조값은 변수에 메모리 주소를 저장

// 1. 원시 타입과 참조 타입(Primitive Type)
// - 원시값을 나타내는 데이터 타입
// - 다른 변수에 할당하면 원시값이 복사된다.
// - 원시값 자체는 변경할 수 없다.(불변성)
// - 변수에 새로운 값을 재할당하는 것은 가능하다.

// 종류: Number, String, Boolean, Undefined,
//      Null, Bigint, Symbol

let a=10;
let b=a;

b=20;

console.log(a); // 10
console.log(b); // 20

// b에 새로운 값을 할당해도 a에도 영향이 없다.

// 2. 참조 타입(Reference Type)
// - 객체를 가리키는 참조값을 통해 접근한다.
// - 다른 변수에 할당하면 참조값이 복사된다.
// - 두 변수에 동일한 객체를 가리킬 수 있다.
// - 동일한 객체의 내부를 수정하면 변경사항을 공유한다.
// 대표적인 종류: Object, Array, Function

let arr1= [1,2,3];
let arr2= arr1;

arr2.push(4);

console.log(arr1); // [1, 2, 3, 4]
console.log(arr2); // [1, 2, 3, 4]

// 3. 객체 예제
let obj1={name:"철수"};
let obj2=obj1;

obj2.name="영희";

console.log(obj1.name); // 영희
console.log(obj2.name); // 영희

// 4. 객체 내부 변경과 변수 재할당의 차이
let x=[1,2,3];
let y=x;

y=[4,5,6];

console.log(x); // [1,2,3]
console.log(y); // [4,5,6]

// y에 새로운 배열을 할당했으므로
// 기존 배열에는 영향을 주지 않는다.

// 5. 학습목적
// - 의도하지 않은 원본 데이터 변경 방지
// - 객체와 배열의 복사 방식 이해
// - 얕은 복사와 깊은 복사 이해
// - React 상태 관리 및 불변성 이해

