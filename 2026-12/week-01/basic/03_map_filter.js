const arr = [1,2,3,4,5];

// 1. map()
// 배열의 각 요소를 변환하여 새로운 배열을 반환
// 원본 배열과 결과 배열의 길이가 동일함
// 계산 결과 자체를 저장(비교해서 나온 결과 자체를 배열에 넣는다 true false)

const mapResult = arr.map(num=>num*2);
console.log("map:", mapResult);
// [2,4,6,8,10]

// 2. filter()
// 조건을 만족하는 요소만 새로운 배열에 저장
// 조건을 만족하는 요소가 없으면 빈 배열 반환
// 계산결과로 통과여부를 판단(trfue가 나온 경우에만 원래 숫자를 배열에 넣는다/)

const filterResult = arr.filter(num=>num>3);
console.log("filter:",filterResult);

// 3. 같은 조건으로 map과 filter 비교
console.log(arr.map(num=>num>3));
// [false, false, false, true, true]

console.log(arr.filter(num=>num>3));
// [4,5]

// 4. 조건을 만족하는 요소가 없는 경우
console.log(arr.filter(num=>num>10));

// 5. 원본 배열 확인
// map과 filter는 원본 배열을 직접 변경하지 않는다.

console.log("원본 배열 출력", arr);

// + filer는 콜백의 반환값이 truthy이면 원본요소를 저장한다.
console.log(Boolean(0));  // false
console.log(Boolean(5));  // true
console.log(Boolean(-5)); // true
