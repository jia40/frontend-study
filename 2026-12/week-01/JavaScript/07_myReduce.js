function myReduce(arr, callback, initialValue) {
    // 순회할 배열의 누적값, 현재값 변수를 선언
    let acc=initialValue;
    
    // 반복문에서 순회하면서 더해야함
    for(let i=0;i<arr.length;i++){
       acc=callback(acc,arr[i])
    }
    // 끝나면 더한 값 반환
    return acc;
}