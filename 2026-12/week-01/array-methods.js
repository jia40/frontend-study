// 2. 배열의 메서드
// push(): 마지막에 추가
// pop(): 마지막 요소 제거
// unshift() : 처음에 추가
// shift(): 처음 요소 삭제
// splice(): 특정 위치의 요소 추가/삭제/교체
// slice(): 특정 범위의 요소 복사, 원본 배열 변경X

const arr=[10,20,30];

arr.push(40); // [10,20,30,40]
arr.pop(); // [10,20,30]
arr.unshift(5); // [5,10,20,30]
arr.shift(); // [10,20,30]

// map(): 배열의 각 요소를 변환하여 새로운 배열 생성(map는 원본배열을 변경하지 않는다.)
const array = [1,2,3,4];
const result= array.map(num=>num*2);
console.log(result); // [2,4,6,8]

// filter(): 조건에 맞는 요소를 추출하여 새로운 배열 생성
const arrray2 = [1,2,3,4];
const result2 = array2.filter(num => num > 2);
console.log(result2); // [3,4]

// reduce(): 값을 누적하여 계산 (acc 누적값, cur 현재값)
const array3 = [1,2,3,4];
const result3= array3.reduce((acc,cur)=> acc+cur,0);
console.log(result3); // 10

// find(): 조건에 맞는 첫번째 요소를 찾아 요소 또는 undefined를 반환
// includes(): 특정 값이 존재하는지 확인하여 boolean으로 반환
// indexOf(): 특정 값의 인덱스 찾아서 인덱스 반환, 없으면 -1 반환
// sort(): 배열의 요소 정렬
const array4= [3,1,4,2];
array4.sort((a,b)=>a-b);
console.log(array4); // [1,2,3,4]

// forEach(): 각 요소에 대해 함수 실행하여 새로운 배열 생성 또는 undefined 반환

