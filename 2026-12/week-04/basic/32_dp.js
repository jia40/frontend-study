// 동적 계획법 (Dynamic Programming)
// 작은 문제의 계산 결과를 저장하고 재사용하여
// 큰 문제를 해결하는 알고리즘

// 1. 일반 재귀함수
function fib(n){
    if(n<=1){
        return n;
    }

    return fib(n-1) + fib(n-2);
}

console.log(fib(6));

// 시간복잡도: O(2^n) (상한)
// 추가 공간복잡도: O(n)

// 2. DP를 활용한 피보나치 수열
function fibDP(n){
    if(n<=1){
        return n;
    }


    // 계산 결과를 저장할 배열
    const dp=Array(n+1).fill(0);

    // 초기값 설정
    dp[0]=0;
    dp[1]=1;

    // 이전 계산 결과를 활용
    for(let i=2;i<=n;i++){
        dp[i]=dp[i-1]+dp[i-2];
    }
    console.log(dp);

    return dp[n];
}

console.log(fibDP(6)); // 8

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)

// DP 문제 해결 순서

// 1. dp[i]가 무엇을 의미하는지 결정
// 2. 초기값을 성정
// 3. 이전 결과와 현재 결과의 관계를 찾는다.
// 4. 반복문 등을 사용하여 결과를 저장
// 5. 최종결과를 반환

// 점화식이란?
// 이전 항의 값을 활용해 현재 항을 구하는 관계식

// 피보나치 점화식
// dp[i] = dp[i-1] + dp[i-2];

// DP 구현 방식
// Top-down: 재귀 호출과 계산 결과 저장(메모이제이션)
// Bottom-up: 작은 문제부터 순서대로 계산(테이블장식)

