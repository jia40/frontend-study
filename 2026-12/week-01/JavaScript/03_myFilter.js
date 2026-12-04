// 콜백결과를 조건 판단에만 사용, 저장하는 것은 원래 값
function myFilter(arr, callback) {
    // 1. 빈 배열 선언
    const result=[];
    // 2. for문으로 배열 순회
    for(let i=0;i<arr.length;i++){
         // 3. 콜백 함수의 반환값이 참인지 확인(현재 요소가 맞는지 검사 즉 callback)
        if(callback(arr[i])){
            // 4. 조건을 만족하면 원본 요소를 저장(조건을 만족했을 때 콜백 결과가 아니라 원본 요소를 넣어야함)
            result.push(arr[i]);
        }
    }
    // 5. 결과 배열 반환
    return result;
}
console.log(myFilter([1, 2, 3, 4], num => num > 2));
// [3, 4]

console.log(myFilter([10, 20, 30], num => num < 25));
// [10, 20]

console.log(myFilter([1, 2, 3], num => num > 10));
// []
