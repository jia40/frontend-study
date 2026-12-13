const students = [
    ["Kim", 90],
    ["Lee", 80],
    ["Park", 95]
];

const names = ["Park", "Choi", "Kim"];

const scores = new Map();
const result = [];

// 1. 학생 정보를 Map에 저장
for(let i = 0; i < students.length; i++){

    const name = students[i][0];
    const score = students[i][1];

    scores.set(name, score);
}

// 2. 검색할 학생 이름 순회
for(let j = 0; j < names.length; j++){

    const name = names[j];

    // 3. 학생 존재 여부 확인
    if(scores.has(name)){
        result.push(scores.get(name));
    } else {
        result.push(-1);
    }
}

console.log(result); // [95, -1, 90]

// 평균 시간복잡도: O(n + m)
// 추가 공간복잡도: O(n + m) (결과 배열 포함)
//
// n: students 배열의 길이
// m: names 배열의 길이
// 일반적인 해시 기반 Map 구현 기준