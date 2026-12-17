// 큐(Queue)
// - 가장 먼저 삽입한 데이터를 가장 먼저 꺼내는 자료구조
// - FIFO(First In, First Out) 선입선출 방식으로 동작

// 2. 큐 생성
const queue=[];

// 3. Enqueue: 맨 뒤에 데이터 추가

queue.push(10);
queue.push(20);
queue.push(30);

console.log(queue); // [10, 20, 30]

// 4. Dequeue: 맨 앞의 데이터 제거 및 반환
const removed = queue.shift();

console.log(removed); // 10
console.log(queue); //[20,30]

// 5. Front: 맨 앞의 데이터 확인
console.log(queue[0]); // 20

// 6. Rear: 맨 뒤의 데이터 확인
console.log(queue[queue.length-1]); // 30

// 7. Size: 데이터 개수 확인
console.log(queue.length); //2

// 8. isEmpth: 빈 큐인지 확인
console.log(queue.length===0); //false

// 9. 빈 배열에서 shift() 호출
const emptyQueue = [];

console.log(emptyQueue.shift()); // undefiend

// 10. 스택과 큐의 차이
// Stack: LIFO, 후입선출
// Queue: FIFO, 선입선출

// Stack: push(), pop()
// Queue: push(), shift()

// 11. 활용 사례
// 주문 및 대기열 관리, 프린터 작업 관리
// BFS(너비 우선 탐색), 태스크 큐

// 12. 복잡도
// - 일반적인 배열 구현 기준

// push(): 분할 상환 O(1)
// shift(): O(n)
// Front: O(1)
// Rear: O(1)
// Size: O(1)

// n개의 데이터를 저장하는 공간: O(n)

// shift()는 남은 요소의 위치를 조정해야 하므로
// 데이터가 많을 경우 비효율적일 수 있다.

// 13. head 인덱스를 활용한 효율적인 큐

const fastQueue= [10,20,30];
let head=0;

// 첫번째 데이터 처리
console.log(fastQueue[head]); // 10
head++;

// 두번째 데이터 처리
console.log(fastQueue[head]); // 20
head++;

// 새로운 데이터 추가
fastQueue.push(40);

// 남은 데이터 확인
console.log(fastQueue.slice(head));

// 맨 앞 데이터
console.log(fastQueue[head]);

// 남은 데이터 개수
console.log(fastQueue.length-head); // 2

// 빈 큐 확인
console.log(head===fastQueue.length); // false

// 복잡도
// Enqueue: 분할상환 O(1)
// Dequeue: O(1)
// Front: O(1)
// Size: O(1)
// slice(): 복사하는 요소 개수에 비례

// 주의: 처리한 데이터가 실제 배열에는 남아 있다.