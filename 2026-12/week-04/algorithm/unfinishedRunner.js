function solution(participant, completion) {
    const counts = new Map();

    // 1. 참가자 배열 순회
    for (let i = 0; i < participant.length; i++) {
        const name = participant[i];

        // 이미 존재하는 이름이라면 개수 증가
        if(counts.has(name)){
            counts.set(name,counts.get(name)+1);
        }else{
            counts.set(name,1);
        }

        // 처음 등장한 이름이라면 1 저장
    }

    // 2. 완주자 배열 순회
    for (let i = 0; i < completion.length; i++) {
        const name = completion[i];

        // 해당 선수의 등장 횟수 1 감소
        counts.set(name,counts.get(name)-1);

    }

    // 3. 완주하지 못한 선수 찾기
    for (let i = 0; i < participant.length; i++) {
        const name = participant[i];

        // 해당 선수의 등장 횟수가 1이라면
        if(counts.get(name)===1){
            return name;
        }

        // 선수 이름 반환
    }

solution(["kim", "lee", "kim"], ["kim", "lee"]);

}
console.log(solution(["kim", "lee", "park"], ["lee", "park"])); // kim
console.log(solution(["a", "b", "c", "d"], ["d", "a", "c"])); // b
console.log(solution(["kim", "lee", "kim"], ["kim", "lee"])); // kim
console.log(solution(["kim"], [])); // kim