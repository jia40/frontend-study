function solution(arr) {
    const counts = new Map();

    // 1. 과일별 등장 횟수 저장
    for(let i=0;i<arr.length;i++){
        const fruits=arr[i];

        if(counts.has(fruits)){
            counts.set(fruits,counts.get(fruits)+1);
        }else{
            counts.set(fruits,1);
        }
    }

    let max=-Infinity;
    let result="";
    // 2. 가장 많이 등장한 횟수 찾기
    
    for(let i=0;i<arr.length;i++){
        const count = counts.get(arr[i]);
        if(count>max){
            max=count;
            result=arr[i];
        }
        
    }
    // 3. 해당 과일 이름 반환
    return result;
}

console.log(solution(["apple", "banana", "apple", "grape", "apple"]));
// apple

console.log(solution(["banana", "apple", "banana"]));
// banana

console.log(solution(["grape"]));
// grape

// 시간복잡도: O(n)
// 추가 공간복잡도: O(n)