function solution(n, lost, reserve) {
    let count = 0;

    // 1. 체육복 배열 초기화
    const clothes = Array(n + 1).fill(1);

    // 2. 분실 처리
    for (let i = 0; i < lost.length; i++) {
        const student = lost[i];
        clothes[student] -= 1;
    }

    // 3. 여벌 처리
    for (let i = 0; i < reserve.length; i++) {
        const student = reserve[i];
        clothes[student] += 1;
    }

    // 4. 체육복 빌려주기
    for (let i = 1; i <= n; i++) {
        if (clothes[i] === 0) {
            if (clothes[i - 1] === 2) {
                clothes[i - 1] -= 1;
                clothes[i] = 1;
            } else if (clothes[i + 1] === 2) {
                clothes[i + 1] -= 1;
                clothes[i] = 1;
            }
        }
    }

    // 5. 참여 가능한 학생 수 계산
    for (let i = 1; i <= n; i++) {
        if (clothes[i] >= 1) {
            count++;
        }
    }

    return count;
}

// 테스트
console.log(solution(5, [2, 4], [1, 3, 5])); // 5
console.log(solution(5, [2, 4], [3]));       // 4
console.log(solution(3, [3], [1]));          // 2
console.log(solution(5, [2, 3], [3, 4]));    // 4
console.log(solution(3, [1], [2]));          // 3