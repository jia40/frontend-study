// 2차원 배열(Two-dimensional Array)

// 배열 내부에 또 다른 배열이 존재하는 구조

// arr[i]: i번째 내부 배열
// arr[i][0]: i번째 내부 배열의 첫 번째 요소
// arr[i][1]: i번째 내부 배열의 두 번째 요소

const arr = [
    [10, 20],
    [30, 40],
    [50, 60]
];

for(let i = 0; i < arr.length; i++){
    console.log(arr[i][0], arr[i][1]);
}

// 내부 배열의 요소 개수가 고정되어 있다면
// 하나의 반복문으로도 각 요소에 접근할 수 있다.