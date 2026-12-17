const commands = [
    "Kim",
    "Lee",
    "COMPLETE",
    "Park",
    "COMPLETE",
    "Choi"
];

const queue = [];

// 1. 명령어 배열 순회
for(let i=0;i<commands.length;i++){
    // 2. COMPLETE인 경우
    if(commands[i]==="COMPLETE"){
        queue.shift();
    // 3. 손님 이름인 경우
    }else{
        queue.push(commands[i]);
    }
}


console.log(queue);

// 시간복잡도: O(n²) (최악의 경우)
// 반복문 내부에서 O(n)인 shift()를 반복 호출할 수 있다.

// 추가 공간복잡도: O(n)
// 모든 명령어가 손님 이름이라면
// 큐에 최대 n개의 데이터가 저장된다.