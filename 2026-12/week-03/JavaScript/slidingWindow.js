const sales = [120, 80, 200, 150, 90, 300, 110];
const k = 3;

let sum = 0;

// 1. 첫 번째 구간의 합 구하기
for(let i=0;i<k;i++){
    sum+=sales[i];
}
// 2. 최댓값 초기화하기
    let max=sum;

// 3. 반복문으로 구간 이동하기
for(let j=k;j<sales.length;j++){
    // 3-1. 구간에서 빠지는 매출 빼기
    sum-=sales[j-k];
    // 3-2. 새로 들어오는 매출 더하기
    sum+=sales[j];
    // 3-3. 최댓값 갱신하기
    max=Math.max(max,sum);
}



// 4. 결과 출력하기
console.log(max);


// 시간복잡도: O(n)
// 추가 공간복잡도: O(1)