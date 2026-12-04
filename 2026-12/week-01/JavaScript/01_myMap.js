// 콜백의 결과값을 저장
function myMap(arr, callback) {
    //1. 결과를 저장할 빈 배열을 만든다.
    const result=[];

    //2. 반복문으로 전달받은 배열을 순회한다.
    //3. 현재 요소를 콜백함수에 전달하여 실행한다.
    //4. 콜백 함수의 반환값을 결과 배열에 추가한다.
    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i]));
    }

    //5. 반복문이 끝나면 결과 배열을 반환한다.
    return result;
}
// 테스트
console.log(myMap([1, 2, 3], num => num * 2));
console.log(myMap([10, 20, 30], num => num + 5));
console.log(myMap([2, 3, 4], num => num * num));
console.log(myMap([], num => num * 2));