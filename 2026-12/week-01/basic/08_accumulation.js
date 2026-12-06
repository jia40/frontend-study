// 누적연산(Accumulation)
// 이전 계산 결과를 다음 계산에 활용하는 문제 패턴

const arr = [1,2,3,4,5];

// 1. for문을 이용한 누적 연산
let sum = 0;

for(let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
}

console.log(sum); // 15

// 2. reduce를 이용한 누적 연산
const result= arr.reduce((acc,cur)=>acc+cur,0);

console.log(result); // 15


// 누적 연산 패턴

// 1. 합계 구하기
sum = sum + arr[i];
// 2. 개수 구하기
// count = count + 1;
// 3. 곱 구하기
product = product * arr[i];
// 합계와 개수의 초기값은 일반적으로 0
// 곱의 초기값은 일반적으로 1

/*
조건문 및 예외 상황 처리
1. if문이 끝나도 이후 코드는 계속 실행된다.
2. if-else는 두 조건 중 하나의 블록만 실행한다.
3. 배열 전체에 대한 판단은 필요한 순회가 끝난 후 수행한다.
4. 평균 계산 시 개수가 0인지 먼저 확인한다.
 */
