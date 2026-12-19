// DFS (Depth First Search)
// 깊이 우선 탐색

// 1. 하나의 경로를 최대한 깊게 탐색
// 2. 더 이동할 곳이 없다면 이전 위치로 돌아간다.
// 3. 재귀함수 또는 스택으로 구현할 수 있다.
// 4. 중복 방문을 방지하기 위해 방문 기록을 관리

// 인접 리스트로 그래프 표현
const graph={
    A: ["B", "C"],
    B: ["A", "D", "E"],
    C: ["A", "F"],
    D: ["B"],
    E: ["B"],
    F: ["C"]
};

// 방문 기록
const visited=new Set();

function dfs(node){

    // 1. 이미 방문했다면 함수 종료
    if(visited.has(node)){
        return;
    }

    // 2. 현재 정점 방문 처리
    visited.add(node);

    // 3. 방문한 정점 출력
    console.log(node);

    // 4. 연결된 정점 탐색
    for(let i=0;i<graph[node].length;i++){

        const next=graph[node][i];

        // 5. 연결된 정점으로 재귀 호출
        dfs(next);
    }
}
dfs("A");

// 출력:
// A
// B
// D
// E
// C
// F

// 시간복잡도: O(V+E)
// V: 정점의 개수
// E: 간선의 개수

// 추가 공간복잡도 : O(V)
// 방문 기록 및 재귀 호출 스택 기준
// 입력 그래프의 저장공간은 제외한다.