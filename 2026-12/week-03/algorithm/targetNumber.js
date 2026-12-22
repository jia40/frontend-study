function solution(numbers, target) {
    let count = 0;

    // index: 현재 사용할 숫자의 인덱스   
    // sum: 현재까지의 누적 합

    function dfs(index, sum) {

        // 1. 모든 숫자를 사용했는지 확인
        if(index===numbers.length){

        // 2. 누적 합이 target과 같으면 count 증가
        if(sum===target){
            count++
        }
        return;
    }
        // 현재 숫자 가져오기
        const num=numbers[index];
        
        // 더하는경우
        dfs(index+1,sum+num);
        // 빼는 경우
        dfs(index+1,sum-num)
    }
    // 6. DFS 탐색 시작
        dfs(0,0);

    return count;
}

console.log(solution([1, 2, 3], 2));       // 1
console.log(solution([1, 1, 1, 1, 1], 3)); // 5
console.log(solution([4, 1, 2, 1], 4));    // 2