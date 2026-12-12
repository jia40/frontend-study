function solution(array, commands) {
    let result = [];

    for(let h = 0; h < commands.length; h++){
        // 1. commands에서 i, j, k 꺼내기
        const i = commands[h][0];
        const j = commands[h][1];
        const k = commands[h][2];

        // 2. slice()로 필요한 범위 자르기
        const arr=array.slice(i-1,j);
        // 3. 자른 배열 오름차순 정렬
        const arrsort=arr.sort((a,b)=>a-b);
        // 4. k번째 값 가져오기
        const karr=arrsort[k-1];
        // 5. result에 push하기
        result.push(karr);

    }

    return result;
}