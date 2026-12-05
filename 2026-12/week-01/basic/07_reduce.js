/*
reduce: 배열의 값을 누적하는 메서드

map: 각 요소를 변환
filter: 조건에 맞는 요소를 추출
reduce: 각 요소를 누적하여 하나의 결과를 생성

acc: accumulator(누적값)
cur: currentValue(현재 요소)
0: 초기깂

*/

const arr = [1,2,3,4];

// 1. 배열의 모든 숫자 더하기
const sum=arr.reduce((acc,cur) => acc+cur,0);
console.log(sum); //10

// 2. 배열의 모든 숫자 곱하기
const multiply=arr.reduce((acc,cur)=> acc*cur,1);
  
console.log(multiply);

// 3. 누적 과정 직접 확인하기
arr.reduce((acc,cur)=>{
    console.log("누적값:",acc,"현재값:",cur);

    return acc+cur;

},0 )