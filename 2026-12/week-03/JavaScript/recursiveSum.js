function sum(n) {
    // 1. 종료 조건 작성
    if(n===0){
        return 0;
    }

    // 2. 재귀 호출 및 결과 반환
    return n+sum(n-1);

}

console.log(sum(0));  // 0
console.log(sum(1));  // 1
console.log(sum(3));  // 6
console.log(sum(5));  // 15
console.log(sum(10)); // 55

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)