function factorial(n) {
    // 1. 종료 조건 작성
    if(n===0){
        return 1;
    }

    // 2. 재귀 호출 및 결과 반환
    return factorial(n-1)*n;

}

console.log(factorial(0)); // 1
console.log(factorial(1)); // 1
console.log(factorial(3)); // 6
console.log(factorial(4)); // 24
console.log(factorial(5)); // 120

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)