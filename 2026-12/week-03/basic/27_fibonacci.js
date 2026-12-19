// 피보나치 수열 (Fibonacci)

// 앞의 두 숫자를 더해 다음 숫자를 만드는 수열
// 0, 1, 1, 2, 3, 5, 8, 13 ...

// F(0)=0
// F(1)=1
// F(n)=F(n-1)+F(n-2)

function fibonacci(n){
    // 종료조건
    if(n===0){
        return 0;
    }

    if(n===1){
        return 1;
    }

    return fibonacci(n-1)+fibonacci(n-2);
}

console.log(fibonacci(0)); // 0
console.log(fibonacci(1)); // 1
console.log(fibonacci(5)); // 5
console.log(fibonacci(6)); // 8

// 시간복잡도: O(2^n) (상한)
// 추가 공간복잡도: O(n)

// 시간복잡도가 커지는 이유:
// 동일한 값을 구하는 재귀 호출이 반복되기 때문이다.

 // 공간복잡도가 O(n)인 이유:
 // 모든 함수가 동시에 스택에 쌓이는 것은 아니며
 // 최대 호출 깊이가 n에 비례하기 때문

 // 중복 계산은 이후 학습할 메모이제이션과
 // 동적 계획법(DP)를 활용하여 개선할 수 있다.