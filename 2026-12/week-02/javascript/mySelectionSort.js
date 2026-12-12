const arr = [7, 2, 9, 4, 1];

// 1. 문제 해결 과정 설계


// 2. 직접 구현
for(let i=0;i<arr.length-1;i++){
    let minIndex=i;
    for(let j=i+1;j<arr.length;j++){
        if(arr[j]<arr[minIndex]){
           minIndex=j;
        }
    }

    let temp=arr[i];
    arr[i]=arr[minIndex];
    arr[minIndex]=temp;
}

console.log(arr);

// 3. 시간복잡도: O(n^2)

// 4. 추가 공간복잡도: O(1)