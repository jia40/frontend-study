const graph = {
    1: [2, 3],
    2: [1, 4],
    3: [1, 5],
    4: [2],
    5: [3],
    6: [7],
    7: [6]
};

// head: 현재 탐색할 위치(숫자)
// queue: 탐색할 정점의 대기열(배열)

function bfs(start) {
    // 1. 큐, 방문 기록, head 변수 선언
    const visited=new Set();
    const queue=[start];
    visited.add(start);

    let head=0;

    // 2. 시작 정점 큐에 추가 및 방문 처리


    // 3. while문으로 큐 탐색
    while (head < queue.length){
         // 3-1. 현재 정점 꺼내기
         const node=queue[head];

        // 3-2. head 이동
        head++

        // 3-3. 연결된 정점 순회
        for(let i=0;i<graph[node].length;i++){
            // 3-4. 방문하지 않은 정점이라면
            // 방문 처리 및 큐에 추가
            const next=graph[node][i];
            if(!visited.has(next)){
                visited.add(next);
                queue.push(next);
            }
        }
    }
    
    // 4. 방문 순서 출력
    console.log("방문 순서:", queue);
    // 5. 연결된 컴퓨터 개수 출력
    console.log("연결된 컴퓨터 개수:", visited.size);

}

bfs(1);

// 시간복잡도: O(V + E)
// 추가 공간복잡도: O(V)