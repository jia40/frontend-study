// 실행 컨텍스트(Execution Context)
// JavaScript 코드 실행에 필요한 정보를 관리하는 환경

// - 1. 전역 실행 컨텍스트
// 스크립트가 실행될 때 생성된다.

// - 2. 함수 실행 컨텍스트
// 함수가 호출될 때마다 생성된다.

// - 3. 콜 스택(Call Stack)
// 실행 컨텍스트를 관리하는 스택 자료구조
// LIFO: Last In, First Out(후입선출)

function first(){
    console.log("first 시작");
    second();
    console.log("first 종료");
}

function second(){
    console.log("second 실행");
}

first();

// 실행 결과
// first 시작
// second 실행
// first 종료

// 주의사항
// 함수 선언 자체로 함수 실행 컨텍스트가 생성되지는 않는다.
// 함수를 호출할 때 생성되고 실행이 종료되면
// 콜 스택에서 제거된다.

