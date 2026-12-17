function solution(arr) {
    const stack=[];
    // 1. 배열을 순회한다
    for(let i=0; i<arr.length; i++){
        // 2. 기존배열에 있었던 연속적인 값이 아니면 push()
        if(arr[i]!==arr[i+1]){
            stack.push(arr[i]);
        }
        
    }
   
    return stack;  
}

// 시간복잡도: O(n)
// 입력 배열을 한 번 순회하기 때문이다.

// 공간복잡도: O(n) (결과 배열 포함)
// 연속된 중복이 없다면 stack에 최대 n개의
// 데이터가 저장되기 때문이다.