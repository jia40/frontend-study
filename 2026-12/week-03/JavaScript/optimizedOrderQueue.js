const commands = [
    "Kim",
    "Lee",
    "COMPLETE",
    "Park",
    "COMPLETE",
    "Choi"
];

const queue = [];
let head = 0;

// 1. 명령어 배열 순회
for(let i=0;i<commands.length;i++){



// 2. COMPLETE인 경우
// 대기 중인 손님이 있다면 head 증가
if(commands[i]==="COMPLETE"){
    if(head<queue.length){
        head++
    }
    
}else
// 3. 손님 이름인 경우 큐에 추가
    queue.push(commands[i]);
}
// 4. 남아 있는 대기열 출력
console.log(queue.slice(head));

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)