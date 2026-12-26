function solution(n) {
    // 1. 결과를 저장할 dp 배열 생성
    const dp=Array(n+1).fill(0);

    // 2. 초기값 설정
    // dp[1]: 1번째 계단까지 올라가는 방법의 개수
    dp[1]=1;
    // dp[2]: 2번째 계단까지 올라가는 방법의 개수
    dp[2]=2;

    // 3. 반복문으로 이전 결과를 이용하여 계산
    for(let i=3;i<=n;i++){
        dp[i]=dp[i-1]+dp[i-2]
    }


    // 4. 최종 결과 반환
    return dp[n];

}

console.log(solution(1)); // 1
console.log(solution(2)); // 2
console.log(solution(3)); // 3
console.log(solution(4)); // 5
console.log(solution(5)); // 8
console.log(solution(6)); // 13

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)