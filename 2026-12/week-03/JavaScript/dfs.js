const graph = {
    1: [2],
    2: [1, 3],
    3: [2, 4],
    4: [3],
    5: [6],
    6: [5]
};

const visited = new Set();

function dfs(node) {
    // 1. 이미 방문한 정점이라면 종료
    if(visited.has(node)){
        return;
    }

    // 2. 현재 정점을 방문 처리
    visited.add(node);

    // 3. 연결된 정점을 반복문으로 탐색
    for(let i=0;i<graph[node].length;i++){
        const next=graph[node][i];
        // 4. 연결된 정점으로 재귀 호출
        dfs(next);
    }


}

// 5. 1번 컴퓨터에서 탐색 시작
dfs(1);


// 6. 방문한 컴퓨터 개수 출력
console.log(visited.has(4));
console.log(visited.has(6));

// 시간복잡도: O(n^2)
// 추가 공간복잡도: O(n)