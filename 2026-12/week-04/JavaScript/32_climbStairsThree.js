function solution(n) {
    // 1. dp 배열 초기화
    const dp=Array(n+1).fill(0);

    // 2. 초기값 설정
    dp[1]=1;
    dp[2]=2;
    dp[3]=4

    // 3. 점화식을 사용하여 반복 계산
    for(let i=4;i<=n;i++){
        dp[i]=dp[i-1]+dp[i-2]+dp[i-3];
    }

    // 4. 결과 반환
    return dp[n];
}

console.log(solution(1)); // 1
console.log(solution(2)); // 2
console.log(solution(3)); // 4
console.log(solution(4)); // 7
console.log(solution(5)); // 13
console.log(solution(6)); // 24

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)