const products = [
    ["apple", 1000],
    ["banana", 2000],
    ["apple", 1500],
    ["grape", 3000]
];

// 1. Map 생성
const map = new Map();

// 2. 상품 정보를 Map에 저장
for(let i=0;i<products.length;i++){
    const name=products[i][0];
    const price=products[i][1];

    map.set(name,price);
}

// 3. apple의 최종 가격 출력
console.log(map.get("apple");

// 4. orange의 존재 여부 출력
console.log(map.has("orange"));

// 5. 전체 상품 종류 수 출력
console.log(map.size);

// 평균 시간복잡도: O(n)
// 상품 배열을 한 번 순회하여 Map에 저장한다.
// 일반적인 해시 기반 Map의 삽입은 평균 O(1)이다.

// 추가 공간복잡도: O(n)
// 모든 상품명이 다를 경우 Map에 n개의 데이터가 저장된다.
// 반복문 내부의 변수는 O(1)의 추가 공간을 사용한다.