// BFS (Breadth First Search)
// 너비 우선 탐색

// 1. 시작 정점과 가까운 정점부터 탐색
// 2. 큐(Queue)를 사용하여 구현
// 3. 방문 기록으로 중복 탐색을 방지
// 4. 간선의 가중치가 없는 그래프에서
//    최단 거리 탐색에 활용할 수 있다.

const graph = {
    A: ["B", "C"],
    B: ["A", "D", "E"],
    C: ["A", "F"],
    D: ["B"],
    E: ["B"],
    F: ["C"]
};

function bfs(start){
    const visited = new Set();

    // 시작 정점을 큐에 추가
    const queue = [start];

    // 시작 정점 방문 처리
    visited.add(start);

    // head 인덱스로 큐 관리
    let head = 0;

    while(head<queue.length){

        // 현재 탐색할 정점 가져오기
        const node=queue[head];
        head++;

        console.log(node);

        // 연결된 정점 탐색
        for(let i=0;i<graph[node].length;i++){
            const next=graph[node][i];

            // 아직 방문하지 않은 정점이라면
            if(!visited.has(next)){
                // 방문 처리
                visited.add(next);

                // 큐에 추가
                queue.push(next);
            }
        }
    }
}

bfs("A");

// 출력: A, B, C, D, E, F

// 시간복잡도: O(V+E)
// 추가 공간복잡도: O(V)

// V: 정점 개수
// E: 간선 개수
