function solution(s) {
    // 1. 가운데 인덱스 구하기
    const mid = Math.floor(s.length/2);

    // 2. 짝수인 경우
    if(s.length%2===0){
        return (s[mid-1]+s[mid]);
    }
    
    // 3. 홀수인 경우
    if(s.length%2===1){
        return s[mid];
    }

}