// 1. fs 모듈 가져오기
const fs=require('fs');

// 2. 입력값 직접 받기
const input = fs.readFileSync(0,'utf-8').trim();

// 3. 소문자로 변환하기
const lower=input.toLowerCase();

// 4. 문자열을 배열로 변환하기
const array=lower.split("");

// 5. p만 추출하기
const p=array.filter(ch=>ch==="p");

// 6. y만 추출하기
const y=array.filter(ch=>ch==="y");

// 7. 개수를 비교하고 결과 출력하기
// return p.length===y.length;
console.log(p.length===y.length);