const commands = ["A", "B", "C", "UNDO", "D", "UNDO", "E"];

const stack = [];

// 1. 명령어 배열 순회
for(let i=0;i<commands.length;i++){
    if(commands[i]==="UNDO"){
        stack.pop();
    }else{
        stack.push();
    }
}

// 2. UNDO인 경우 마지막 문자 제거


// 3. 일반 문자인 경우 스택에 추가


console.log(stack);

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)