// 정렬 (Sorting) - JavaScript sort()

// 1. 정렬이란?
// - 데이터를 특정 기준에 따라 순서대로 배치하는 것
// - 오름차순: 작은 값-> 큰 값
// - 내림차순: 큰 값-> 작은 값

// 2. 기본 sort()
// - 비교함수가 없으면 문자열로 변환하여 비교한다.
// - 숫자 정렬 시 주의해야함

const arr1 = [10, 2, 30, 1];
arr1.sort();
console.log(arr1); // [1, 10, 2, 30]

// 3. 숫자 오름차순
const arr2 = [5, 3, 8, 1, 4];
arr2.sort((a,b) => a-b);
console.log(arr2); // [1, 3, 4, 5, 8]

// 4. 숫자 내림차순
const arr3 = [5, 3, 8, 1, 4];
arr3.sort((a,b)=>b-a);
console.log(arr3); // [8, 5, 4, 3, 1]

// 5. 비교 함수의 반환값
// - 음수: a를 b보다 앞에 배치
// - 양수: b를 a보다 앞에 배치
// - 0: 기존 상대적 순서 유지

// 오름차순: a-b
// 내림차순: b-a

// 6. 원본 배열 변경
// sort()는 원본 배열을 변경한다.

const arr4=[5,3,1];
const sorted1=arr4.sort((a,b)=>a-b);

console.log(arr4);    // [1, 3, 5]
console.log(sorted1); // [1, 3, 5]
console.log(arr4 === sorted1); // true

// 7. 불변성 유지
// - 전개 연산자로 새로운 배열을 만든 후 정렬한다.

const arr5=[5,3,1];
const sorted2=[...arr5].sort((a,b)=>a-b);

console.log(arr5);    // [5, 3, 1]
console.log(sorted2); // [1, 3, 5]
console.log(arr5 === sorted2); // false

// 8. 객체 배열 정렬

const users=[
    {name: "A", score: 80},
    {name: "B", score: 95},
    {name: "C", score: 70}
];

const ranking = [...users].sort(
    (a,b)=>b.score-a.score
);

console.log(ranking);

// B: 95
// A: 80
// C: 70

// 9. 시간복잡도
// - 일반적인 효율적 비교 기반 정렬: O(n Log n)
// - JavaScript sort()의 구체적인 시간, 공간복잡도는
//   JS 엔진의 구현에 따라 달라진다.
// - 전개 연산자로 배열을 복사하면 O(n)의 추가 공간이 필요하다.ㅈ