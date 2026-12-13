const arr = [1, 3, 2, 1, 3, 1, 4, 2];

// 1. Map 생성
const counts= new Map();
let count=0;
// 2. 배열 전체 탐색
for(let i=0;i<arr.length;i++){

    const num=arr[i];

    if(counts.has(num)){
        counts.set(num,counts.get(1)+1);
    }else{
        counts.set(num,1);
    }
}
// 3. 이미 존재하는 숫자라면 등장 횟수 증가

// 4. 처음 등장한 숫자라면 1 저장

// 5. 결과 출력
console.log(counts);
// 시간복잡도: O(n)
// 추가 공간복잡도:O(n)

// arr[i]          // 원본 배열에서 숫자 가져오기
// counts.has(num) // Map에서 존재 여부 확인
// counts.get(num) // Map에서 기존 횟수 조회
// counts.set(num, counts.get(num) + 1); // Map에 갱신