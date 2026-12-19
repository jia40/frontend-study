function minWindowSum(arr, k) {
    // 1. 첫 번째 구간의 합 계산
    let sum=0;

    for(let i=0;i<k;i++){
        sum+=arr[i];

    }
    // 2. 최솟값 초기화
    let min=sum;

    for(let i=k;i<arr.length;i++){
         // 3. 구간 이동 및 최솟값 갱신
        sum-=arr[i-k];
        sum+=arr[i];
        min=Math.min(min,sum);
    }

    // 4. 결과 반환
    return min;

}
console.log(minWindowSum([4, 2, 7, 1, 3, 6], 2)); // 4
console.log(minWindowSum([5, 2, 8, 1, 4], 3)); // 11
console.log(minWindowSum([-3, -5, 2, -1], 2)); // -8
console.log(minWindowSum([10, 20, 30], 1)); // 10

// 시간복잡도: O(n)
// 추가 공간복잡도: O(1)