const fs = require("fs");

// 1. 입력값 받아오기
const input=fs.readFileSync(0,'utf8')
    .trim()
    .split(/\s+/)
    .map(Number);

// 2. N, K, 정수 배열 분리하기
const N=input[0]; // 전체개수
const K=input[1]; // 구간크기
const arr=input.slice(2); //실제 배열

let sum = 0;
// 3. 첫 번째 구간의 합 계산하기
for(let i=0;i<K;i++){
    sum+=arr[i];
}

// 4. 최댓값 초기화하기
let max=sum;

// 5. 슬라이딩 윈도우 구현하기
for(let i=K;i<arr.length;i++){
    sum-=arr[i-K];
    sum+=arr[i];
    max=Math.max(max,sum);

}

// 6. 결과 출력하기
console.log(max);


// 시간복잡도: O(n)
// 알고리즘 자체의 추가 공간복잡도: O(1)
// 입력값 처리를 포함한 추가 공간복잡도: O(n)