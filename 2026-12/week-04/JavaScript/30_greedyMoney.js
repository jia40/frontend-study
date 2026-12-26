const units = [10000, 5000, 1000, 500, 100, 50, 10];
let money = 18670;

let count = 0;
const result = [];

// 1. 화폐 단위 배열 순회하기
for(let i=0;i<units.length;i++){
    // 2. 현재 화폐 단위의 사용 가능 개수 계산
    const unit=units[i];
    
    // 현재 화폐의 시용 개수
    const amount=Math.floor(money/unit);
    // 남은 개수
    const remain=money%unit
    // 3. 전체 사용 개수 누적
    count+=amount;
    // 4. 사용 개수를 result 배열에 저장
    result.push(amount);
    // 5. 남은 금액 갱신
    money=remain;


}
// 6. 결과 출력
console.log(result); // [1, 1, 3, 1, 1, 1, 2]
console.log(count);  // 10

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)