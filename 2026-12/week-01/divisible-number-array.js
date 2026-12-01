
//  나누어 떨어지는 숫자 배열
function solution(arr, divisor) {
    //1. 조건에 맞는 배열 출력하기
    const result=arr.filter(num=>num%divisor===0)
    
    // 2. 결과 배열이 비어 있는지 확인하기
    // 3. 비어 있다면 [-1] 반환하기
    if(result.length===0){
        return [-1];
    }
    
    // 4. 오름차순 정렬하기
    result.sort((a,b)=>a-b);
    
    //5. 결과 반환하기
    return result
}