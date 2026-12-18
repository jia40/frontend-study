// 투 포인터 (Two Pointers)

// 1. 2개의 인덱스를 이용하여 데이터를 탐색하는 기법
// 2. 불필요한 탐색을 줄일 수 있다.
// 3. 정렬된 배열에서 두 수의 합을 찾는 문제에 활용

const arr=[1,2,4,6,9];
const target=8;

let left=0;
let right=arr.length-1;

while(left<right){
    const sum=arr[left]+arr[right];

    if(sum===target){
        console.log(arr[left],arr[right]);
        break;
    }else if(sum<target){
        left++;
    }else{
        right--;
    }
}
console.log(hap);

// 출력: 2 6

// 합이 목표값보다 작으면 left 증가
// 합이 목표값보다 크면 right 감소
// 두 포인터가 만나면 탐색 종료

// 시간복잡도: O(n)
// 추가 공간복잡도: O(1)
// 이미 정렬된 배열을 기준으로 한다.