/*
========================================
프론트엔드 기술 면접 정리 (2026.12.04)
========================================

Q1. 호이스팅(Hoisting)이란 무엇인가요?

호이스팅은 JavaScript에서 코드를 실행하기 전에
변수와 함수의 선언을 미리 처리하여 선언부가
위로 끌어올려진 것처럼 동작하는 현상입니다.

실제로 코드의 위치가 이동하는 것은 아니며,
변수에 할당되는 값까지 끌어올려지는 것은 아닙니다.
*/

console.log(a); // undefined
var a = 10;
console.log(a); // 10


/*
Q2. var, let, const의 호이스팅 차이는 무엇인가요?

var, let, const는 모두 호이스팅됩니다.

var는 코드 실행 전에 undefined로 초기화되므로
선언문 실행 전에도 접근할 수 있습니다.

let과 const는 초기화되기 전까지 TDZ에 존재하므로
접근하면 ReferenceError가 발생합니다.

let은 초기값 없이 선언할 수 있지만
const는 일반적인 변수 선언 시 초기값이 필수입니다.
*/

// console.log(b); // ReferenceError
let b;
console.log(b); // undefined

b = 20;
console.log(b); // 20

// console.log(c); // ReferenceError
const c = 30;
console.log(c); // 30

// const d; // SyntaxError


/*
Q3. TDZ란 무엇인가요?

TDZ는 Temporal Dead Zone(일시적 사각지대)의 약자로,
스코프의 시작부터 변수가 초기화되기 전까지
해당 변수에 접근할 수 없는 구간을 의미합니다.

let과 const는 TDZ의 영향을 받으며,
이 구간에서 변수에 접근하면 ReferenceError가 발생합니다.
*/

{
    // TDZ 시작

    // console.log(num); // ReferenceError

    let num = 100; // 초기화, TDZ 종료

    console.log(num); // 100
}


/*
Q4. map()과 filter()의 차이점을 설명해 주세요.

map은 배열의 각 요소에 콜백 함수를 실행하고
그 반환값을 새로운 배열에 저장하는 메서드입니다.

filter는 콜백 함수의 반환값이 참으로 평가되는
원본 요소만 새로운 배열에 저장하는 메서드입니다.

두 메서드 모두 새로운 배열을 반환하며
원본 배열을 직접 변경하지 않습니다.

map: 요소 변환
filter: 요소 선택
*/

const arr = [1, 2, 3, 4, 5];

console.log(arr.map(num => num * 2));
// [2, 4, 6, 8, 10]

console.log(arr.map(num => num > 3));
// [false, false, false, true, true]

console.log(arr.filter(num => num > 3));
// [4, 5]

console.log(arr.filter(num => num > 10));
// []

console.log(arr);
// [1, 2, 3, 4, 5]


/*
Q5. Truthy와 Falsy란 무엇인가요?

Truthy는 Boolean으로 변환했을 때
true로 평가되는 값입니다.

Falsy는 Boolean으로 변환했을 때
false로 평가되는 값입니다.

JavaScript의 if문이나 filter() 등에서
참과 거짓을 판단할 때 사용됩니다.

대표적인 Falsy 값:
false, 0, -0, 0n, "", null, undefined, NaN

대표적인 Truthy 값:
0이 아닌 일반적인 숫자, 비어 있지 않은 문자열,
배열, 객체 등
*/

// Truthy
console.log(Boolean(10));      // true
console.log(Boolean(-10));     // true
console.log(Boolean("hello")); // true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true

// Falsy
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false

// filter에서 Truthy와 Falsy 활용
const numbers = [-2, -1, 0, 1, 2];

console.log(numbers.filter(num => num));
// [-2, -1, 1, 2]