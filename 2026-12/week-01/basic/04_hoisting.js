// 호이스팅이란?
// 코드를 실행하기 전에 변수와 함수의 선언을 미리 처리하는 현상
// 선언은 미리 처리되지만 값의 할당은 미리 이루어지지 않는다.

// 1. var의 호이스팅
// 선언 전에 접근하면 undefined가 반환된다.

console.log("선언 전:", a);
var a= 10;
console.log("선언 후:", a);

// 2. let의 호이스팅
// 호이스팅되지만 초기화 전에는 접근 불가능

// console.log(b); // ReferenceError
let b = 20;
console.log("let 선언 후:", b);

// 3. const의 호이스팅
// let과 마찬가지로 초기화 전에는 접근 불가능

// console.log(c); // ReferenceError
const c = 30;
console.log("const 선언 후:", c);

// 4. TDZ)Temporal Dead Zone
// 스코프의 시작부터 변수가 초기화되기 전까지 변수에 접근할 수 없는 구간

// 5. undefined와 ReferenceError의 차이
// undefined: 값이 할당되지 않은 상태 등을 나타내는 값
// ReferenceError: 접근할 수 없는 변수 등을 참조했을 때 발생하는 오류

// 6. 추가 이해
// 호이스팅은 선언을 미리 처리하는 현상이다.
// 값의 할당까지 끌어올려지는 것은 아니다.

// var는 실행 전에 undefined로 초기화된다.
// let, const는 초기화 전까지 TDZ에 존재한다.

// let a;를 실행하면 undefined로 초기화된다.

// 처리되지 않은 오류가 발생하면 이후 코드는 실행되지 않는다.

// console.log(a)는 변수 이름이 아니라
// 변수에 저장된 값을 출력한다.