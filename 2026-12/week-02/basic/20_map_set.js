// Map과 Set

// 1. Map
// - Key와 Value를 한 쌍으로 저장하는 자료구조 Key는 중복될 수 없다.
// - 같은 Key에 값을 저장하면 기존 값이 변경된다.

// - 배열 메서드 map()과 자료구조 Map은 다르다.

const map = new Map();

// 데이터 추가
map.set("apple", 3);
map.set("banana", 2);

console.log(map);

// 값 가져오기
console.log(map.get("apple"));

// 존재하지 않는 Key 조회
console.log(map.get("grape")); // undefined

// 데이터 존재 여부
console.log(map.has("apple")); //true
console.log(map.has("grape")); //false

// 데이터 개수
console.log(map.size); //2

// 데이터 수정
map.set("apple",5);
console.log(map.get("apple")); // 5

// 데이터 삭제
map.delete("banana");
console.log(map);

// 2. Map을 활용한 빈도수 계산
const fruits = ["apple", "banana", "apple", "grape", "apple"];

const counts=new Map();
for(let i=0;i<fruits.length;i++){
    const fruit = fruits[i];

    if(counts.has(fruit)){
        counts.set(fruit,counts.get(fruit)+1);
    }else{
        counts.set(fruit,1);
    }
}
console.log(counts);

// apple: 3
// banana: 1
// grape: 1

// Map 순회하기
for(const [key,value] of counts){
    console.log(key,value);
}

// 구조 분해 할당을 활용하여
// key와 value를 각각 가져올 수 있다.

// 3. Set
// - 중복되지 않는 값을 저장하는 자료구조

const set=new Set();

// 데이터 추가
set.add(10);
set.add(20);
set.add(10);

console.log(set); // Set(2) {10, 20}

// 데이터 존재 여부
console.log(set.has(10)); //true
console.log(set.has(30)); //false

// 데이터 개수
console.log(set.size); //2

// 데이터 삭제
set.delete(20);

console.lop(set); // Set(1){10}

// 4. Set을 활용한 중복 제거

const arr = [1,2,2,3,3,3,4];

const unique=new Set(arr);

console.log(unique);

// Set을 배열로 변환
const result = [...unique];
console.log(result); // [1, 2, 3, 4]

// 한 줄로 구현
const result2=[...new Set(arr)];

console.log(result2); // [1, 2, 3, 4]

// 5. 시간복잡도와 공간복잡도
// - 일반적인 해시 기반 구현을 가정한다.
// - Map 빈도수 계산
// 평균 시간복잡도: O(n)
// 추가 공간복잡도: O(n) (최악의 경우)

// - Set 중복 제거
// 평균 시간복잡도: O(n)
// 추가 공간복잡도: O(n) (최악의 경우)

// 모든 요소가 서로 다르면
// 입력 크기만큼 데이터를 저장해야 하기 때문이다.

// 6. 핵심 정리
// Map: Key와 Value 저장
// Set: 중복되지 않는 Value 저장

// Map 추가: set()
// Set 추가: add()

// 존재 여부 확인: has()
// 데이터 개수: size
// 데이터 삭제: delete()
// 전체 삭제: clear()

// Array: Length
// Map, Set: size

// Map은 빈도 수 계산에 유용하다.
// Set은 중복 제거와 존재 여부 확인에 유용하다.

// - has() : 있는지 확인
// - get() : 기존 값을 가져오기
// - set() : 값을 저장하거나 갱신하기