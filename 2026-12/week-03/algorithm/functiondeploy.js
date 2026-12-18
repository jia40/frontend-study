function solution(progresses, speeds) {
    const days = [];

    // 1. 완료 일수 계산
    for (let i = 0; i < progresses.length; i++) {
        const work = 100 - progresses[i];
        const complete = Math.ceil(work / speeds[i]);
        days.push(complete);
    }

    // 2. 배포 개수 계산 (직접 구현)
    const result = [];
    let deployDay = days[0];
    let count = 1;

    for (let i = 1; i < days.length; i++) {
        // 함께 배포할 수 있다면 count 증가
        if(days[i]<=deployDay){
            count++
        }else{
            result.push(count);
            deployDay=days[i];
            count=1;
        }
        // 함께 배포할 수 없다면
        // 기존 count 저장
        // deployDay 갱신
        // count를 1로 초기화
    }

    // 3. 마지막 배포 개수 추가
    result.push(count);
    
    return result;
}