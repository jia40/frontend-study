// 슬라이딩 윈도우 (Sliding Window)

// 1. 연속된 구간을 이동시키면서 탐색하는 알고리즘 기법
// 2. 이전 계산결과를 재사용하여 중복 연산을 줄인다.
// 3. 연속된 구간의 합, 평균, 최대값 등을 구할 때 활용

// 예제: 연속된 3개 숫자의 최대 합 구하기

const arr=[2,5,1,8,3,4];

const k=3;

let sum=0;

// 1. 첫번째 구간의 합 계산
for(let i=0;i<k;i++){
    sum+=arr[i];
}

// 2. 최댓값 초기화
let max = sum;

// 3. 윈도우 이동
for(let i=k;i<arr.length;i++){

    // 이전 구간의 첫 번째 요소 제거
    sum-=arr[i-k];

    // 새로운 요소 추가
    sum+=arr[i];

    // 최댓값 갱신
    max=Math.max(max,sum);

}

console.log(max); // 15

// 시간복잡도: O(n)
// 추가 공간복잡도: O(1)

// 핵심공식:
// sum=sum - arr[i-k] + arr[i];

// 이 예제는 1 <= k < arr.Length인 경우를 가정한다.