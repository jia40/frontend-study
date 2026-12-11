const arr = [3, 8, 2, 10, 5];

// 1. 문제 해결 과정 설계
let max=-Infinity;
let min=Infinity;

for(let i=0;i<arr.length;i++){
    max=Math.max(max,arr[i]);
    min=Math.min(min,arr[i]);
}
const result=max-min;
console.log(result);

// 2. 직접 구현


// 3. 시간복잡도: O(n)

// 4. 추가 공간복잡도: O(1)