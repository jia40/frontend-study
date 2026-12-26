function myBinarySearch(arr, target) {
    // 1. left, right 초기화
    let left=0;
    let right=arr.length-1;

    // 2. while문으로 탐색
    while(left<=right){
    // 3. 가운데 인덱스 계산
        const mid=Math.floor((left+right)/2);

        if(arr[mid]===target){
            return mid;
        }else if(target>arr[mid]){
            left=mid+1;
        }else{
            right=mid-1;
        }
            
        
    // 4. 원하는 값을 찾았다면 인덱스 반환

    // 5. target이 가운데 값보다 크다면 left 이동
   
    // 6. target이 가운데 값보다 작다면 right 이동

    // 7. 찾지 못했다면 -1 반환
    }
    return -1;
}

console.log(myBinarySearch([2, 4, 6, 8, 10], 8)); // 3
console.log(myBinarySearch([1, 3, 5, 7, 9], 1));  // 0
console.log(myBinarySearch([1, 3, 5, 7, 9], 9));  // 4
console.log(myBinarySearch([1, 3, 5, 7, 9], 6));  // -1
console.log(myBinarySearch([5], 5));              // 0

// 시간복잡도: O(log n)
// 탐색 범위가 매 반복마다 절반씩 감소한다.

// 추가 공간복잡도: O(1)
// 입력 크기와 관계없이 일정한 개수의 변수만 사용한다.