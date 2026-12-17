const commands = ["A", "B", "C", "UNDO", "D", "UNDO", "E"];

const stack = [];

// 1. 명령어 배열 순회


// 2. UNDO인 경우 마지막 문자 제거


// 3. 일반 문자인 경우 스택에 추가


console.log(stack);

// 시간복잡도:
// 추가 공간복잡도: