function solution(a, b, n) {

    let result = 0;
    // a= 교환에 필요한 빈병 
    // b= 한번의 교환으로 받는 콜라
    // n= 처음에 가진 빈병 수

    // 1. 빈 병이 충분한 동안 반복
    while(n>=a){
         let cola=n%a; // 18개
        // 2. 교환 가능한 횟수 구하기
        let count=cola/a;
        // 3. 교환하지 못하고 남은 빈 병 구하기
        let nochange=n-count;
        // 4. 새로 받은 콜라 개수 구하기
        let newcola=count*b;
        // 5. 받은 콜라 개수 누적하기
        for(let i=0;i<count;i++){
            let sum=newcola++;
        }
        // 6. 현재 가지고 있는 빈 병 개수 갱신하기
        n=nochange+newcola;
    }
    // 7. 반복 종료 후 누적 결과 반환
    return result;

}