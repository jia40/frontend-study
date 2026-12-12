// 선택 정렬과 버블 정렬

// 1. 요소의 위치 교환(Swap)
// 두 변수의 값을 교환할 때 임시 변수 temp를 사용할 수 있다.

let a=10;
let b=20;

let temp=a;
a=b;
b=temp;

console.log(a,b); // 20, 10

// 구조 분해 할당으로도 교환할 수 있다.

[a,b]=[b,a];
console.log(a,b); // 10, 20

// 2. 선택 정렬 (Selection Sort)
// - 정렬되지 않은 범위에서 최솟값을 찾아 해당 범위의 첫 번재 요소와 교환
// - 최솟값의 인덱스를 기억한다.
// - 시간복잡도: O(n²)
// - 추가 공간복잡도: O(1)

const arr1 = [5,3,8,1,4];

for(let i=0;i<arr1.length-1;i++){
    // 현재 위치를 최솟값의 인덱스로 설정
    let minIndex=i;

    // 나머지 요소 탐색
    for(let j=i+i;j<arr1.length;j++){
        // 더 작은 값이 존재하면 인덱스 갱신
        if(arr1[j]<arr1[minIndex]){
            minIndex=j;
        }
    }
    // 최솟값과 현재 위치의 값을 교환
    let temp = arr1[i];
    arr1[i]=arr1[minIndex];
    arr1[minIndex]=temp;

    console.log("선택 정렬",[...arr1]);
}

console.log("최종 결과", arr1);

// 3. 버블 정렬 (Bubble Sort)
// - 서로 인접한 두 요소를 비교
// - 순서가 잘못되어 있다면 두 값을 교환
// - 한 바퀴 탐색이 끝나면 가장 큰 값이 정렬되지 않은 범위의 맨 뒤로 이동

// 시간복잡도: O(n²)
// 추가 공간복잡도: O(1)

const arr2 = [5, 3, 8, 1, 4];

for(let i=0;i<arr1.length-1;i++){
    // 이미 정렬된 뒤쪽 요소는 비교하지 않는다.
    for(let j=0;j<arr2.length-1;j++){
        // 현재 값이 다음 값보다 크면 교환
        if(arr2[j]>arr2[j+1]){
            let temp=arr2[j];
            arr2[j]=arr2[j+1];
            arr2[j+1]=temp;
        }
    }
    console.log("버블 정렬:", [...arr2]);
}

console.log("최종 결과", arr2);

// 4. 정렬 알고리즘 핵심 비교
// - 선택 정렬: 가장 작은 값을 찾아 앞에 배치
// - 버블 정렬: 인접한 두 요소를 비교하고 교환
// -> 두 알고리즘 모두 위 구현 기준 시간복잡도 O(n²), 추가 공간복잡도 O(1)

// - 효율적인 비교 기반 징렬 알고리즘의 예
// 1. 병합정렬: O(n Log n)
// 2. 힙 정렬: O(n Log n)