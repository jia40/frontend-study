const arr = [2, 3, 5, 7, 11, 15];
const target = 18;

let left = 0;
let right = arr.length - 1;
let found=false;
// 1. while문으로 탐색하기
while(left<right){
    // 2. 두 요소의 합 계산하기
    const hap=arr[left]+arr[right];

    // 3. 합이 target과 같으면 출력하고 종료
    if(target===hap){
        console.log(arr[left],arr[right])
        found=true;
        break;
    }

    // 4. 합이 target보다 작으면 left 이동
    else if(hap<target){
        left++;
    }
    // 5. 합이 target보다 크면 right 이동
    else if(hap>target){
        right--;
    }
    
}
// 6. 숫자 쌍을 찾지 못한 경우 -1 출력
    if(found===false){
        console.log(-1);
    }

// 시간복잡도: O(n)
// 추가 공간복잡도: O(1)