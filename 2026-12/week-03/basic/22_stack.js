// 스택(Stack)

// 1. 스택이란?
// - 가장 마지막에 삽입된 데이터를
// 가장 먼저 꺼내는 자료구조이다

// - LIFO(Last In, First Out)
// 후입선출 방식으로 동작한다.

// JavaScript에서는 배열의 push(), pop()을
// 활용하여 스택을 구할 수 있다.

// 2. 스택 생성
const stack=[];

// 3. push: 데이터 추가

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack); // [10, 20, 30]

// 4. Pop: 마지막 데이터 제거 및 반환
const removed=stack.pop();

console.log(removed); // 30
console.log(stack);   // [10, 20]

// 5. Peek: 마지막 데이터 확인
// - 데이터를 제거하지 않고 확인한다.

const top= stack[stack.length-1];

console.log(top);  // 20
console.log(stack);  // [10, 20]

//6. Size: 데이터 개수 확인
console.log(stack.length); // 2

// 7. isEmpty: 빈 스택인지 확인
console.log(stack.length===0); //false

// 8. 빈 스택에서 pop() 호출
const emptyStack=[];
console.log(emptyStack.pop());

// 9. push()와 pop()의 반환값
// - push(): 추가한 후의 배열의 길이를 반환
// - pop(): 제거된 데이터를 반환

const numbers=[10,20];

console.log(numbers.push(30)); // 3
console.log(numbers.pop()); // 30
console.log(numbers);

// 10. 스택의 활용 사례
// 실행취소(Undo), 브라우저 방문 기록 관리
// Javascript 콜 스택
// 괄호 유효성 검사, DFS(깊이 우선 탐색)

// 11. 복잡도
// 일반적인 동적 배열 기반 스택 기준

// push: 분할상환 O(1)
// pop: O(1)
// peek: O(1)
// size: O(1)
// isEmpty: O(1)
// 전체 탐색: O(n)

// 스택에 n개의 데이터를 저장할 경우
// 공간복잡도: O(n)s