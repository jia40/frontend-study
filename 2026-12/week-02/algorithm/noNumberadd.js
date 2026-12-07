function solution(numbers) {


    let numbersum=0;
    
    // numbers 배열 순회 후 없는 숫자 찾기인데 어차피 더할거니까
    // 0-9 더해가지고 numbers 빼면
    for(let i=0;i<numbers.length;i++){
        numbersum=numbersum+numbers[i];
    }
    // 없는 수 배열 선언
    const nonumber=45-numbersum;
    return nonumber;
}