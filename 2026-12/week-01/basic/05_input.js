/*
========================================
JavaScript 입력값 처리
========================================

1. fs: node.js에서 제공하는 파일 시스템 모듈
2. require('fs'): fs 모듈을 가져오는 방법
3. readFileSync(): 데이터를 동기적으로 읽는 함수
4. 0: 표쥰입력
5. utf8: 입력값을 문자열로 읽기 위한 인코딩
6. trim(): 문자열 양쪽의 공백과 줄바꿈 제거
*/

const fs=require('fs');
const input = fs. readFileSync(0,'utf8').trim();

console.log("입력값: ",input);
console.log("자료형:", typeof input);

/*
========================================
1. 문자열 입력받기
========================================
*/

// 입력값이 hello인 경우
const str=input;

console.log(str);        // hello
console.log(str.length); // 5
console.log(str[0]);     // h
/*
========================================
2. 숫자 입력받기
========================================

입력값은 기본적으로 문자열이다.
숫자로 사용하려면 Number()를 이용해 변환해야 한다.
*/
const num=Number("10");

console.log(num);        // 10
console.log(typeof num); // number

// 문자열과 숫자의 차이

console.log("10" + "20"); // "1020"
console.log(10 + 20);     // 30

/*
========================================
3. split() - 문자열 나누기
========================================

문자열을 특정 기준으로 나누어 배열로 반환한다.
*/

const str1="10 20 30";

console.log(str1.split(" "));
// ["10", "20", "30"]

const str2 = "apple,banana,orange";

console.log(str2.split(","));
// ["apple", "banana", "orange"]

const str3 = "hello";

console.log(str3.split(""));
// ["h", "e", "l", "l", "o"]
/*
========================================
4. 숫자 배열 만들기
========================================

split()으로 문자열을 나누고
map()으로 각 문자열을 숫자로 변환한다.
*/

const data="10 20 30";

const stringArray = data.split(" ");

console.log(stringArray);
//["10","20","30"]

const numberArray=stringArray.map(num=>Number(num));

console.log(numberArray);
//[10,20,30]

// 더 간단하게 작성하는 방법
console.log(data.split(" ").map(Number));
// [10,20,30]

/*
========================================
5. 여러 줄 입력 처리
========================================

줄바꿈을 기준으로 문자열을 나눌 수 있다.
\r?\n : Windows와 Unix 줄바꿈을 모두 처리
*/

const lines = "apple\nbanana\norange";

console.log(lines.split(/\r?\n/));
// ["apple","banana","orange"]

/*
========================================
6. trim() - 양쪽 공백 제거
========================================

문자열 양쪽의 공백과 줄바꿈을 제거한다.
문자열 중간에 있는 공백은 제거하지 않는다.
*/

const text = "   hello world   ";
console.log(text.trim());
// hello world
