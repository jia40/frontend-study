function solution(s) {
    
    // 1. 소문자로 변환하기
    let lower=s.toLowerCase();
    // 2. 문자열을 배열로 변환하기
    const array=lower.split("");
    // 3. p만 추출하기
    let p=array.filter(i=>i==="p");
    // 4. y만 추출하기
    let y=array.filter(i=>i==="y");
    // 5. p와 y의 개수 비교하기

        return p.length===y.length;
    // 6. 결과 반환하기
}
