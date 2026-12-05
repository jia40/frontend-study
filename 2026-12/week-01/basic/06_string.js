// 1. toLowerCase(): 소문자로 변환
// 2. toUpperCase(): 대문자로 변환
// 두 메서드 모두 원본 문자열을 변경하지 않는다.

const str = "Hello World";

console.log(str.toLowerCase());
// hello world

console.log(str.toUpperCase());
// HELLO WORLD

console.log(str);
// Hello World

// 3. 문자열을 배열로 변환
const text = "apple";
console.log(text.split(""));
// ["a", "p", "p", "l", "e"]

// 4. 특정 문자의 개수 구하기
const arr = text.split("");
const result = arr.filter(ch=>ch ==="p");

console.log(result);

console.log(result.length);
// 2