// 이분 탐색 (Binary Search)

// 정렬된 배열에서 탐색 범위를 절반씩 줄이는 알고리즘
// 반드시 데이터가 정렬되어 있어야 한다.

// Left: 탐색 범위의 시작 인덱스
// Right: 탐색 범위의 마지막 인덱스
// Mid: 탐색 범위의 가운데 인덱스

function binarySearch(arr,target){
    let left=0;
    let right=arr.length-1;

    while(left<=right){
        const mid=Math.floor((left+right)/2);

        // 원하는 값을 찾은 경우
        if(arr[mid]===target){
            return mid;
        }

        // 찾은 값이 가운데 값보다 큰 경우
        if(arr[mid]<target){
            left= mid+1;
        }else{
            // 찾는 값이 가운데 값보다 작은경우
            right=mid-1;
        }
    }
    // 찾는 값이 존재하지 않는 걍으
    return -1;
}

const arr = [2,5,8,12,16,23,38];

console.log(binarySearch(arr, 23)); // 5
console.log(binarySearch(arr, 2));  // 0
console.log(binarySearch(arr, 38)); // 6
console.log(binarySearch(arr, 10)); // -1

// 시간복잡도: O(Log n)
// 추가 공간복잡도: O(1)

// 시간복잡도가 O(Log n)인 이유:
// 탐색할 데이터의 범위가 매 반복마다 절반씩 감소

// 추가 공간복잡도가 O(1)인 이유:
// 입력 크기가 증가해도 left,right,mid 변수만 사용한다.