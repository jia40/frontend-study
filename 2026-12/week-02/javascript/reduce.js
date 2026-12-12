// 문제: 홀수의 제곱의 합 구하기
// 다음 배열에서 홀수인 숫자만 골라 각각 제곱한 뒤 합계를 구하시오.

const arr = [1, 2, 3, 4, 5, 6];

let sum=0;
for(let i=0;i<arr.length;i++){
    if(arr[i]%2!==0){
        sum=sum+arr[i]*arr[i];
    }
}
console.log(sum);