const arr = [5, 3, 1, 5, 2, 3, 4, 1];

// 1. 중복 제거
const unique=new Set(arr);

// 2. 배열로 변환
const result= [...unique];

// 3. 오름차순 정렬
const resultarr=[...result].sort((a,b)=>a-b);
// 4. 결과 출력
console.log(resultarr);

//const result = [...new Set(arr)].sort((a,b) => a-b);