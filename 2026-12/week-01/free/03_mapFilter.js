const numbers = [10, 20, 30, 40, 50];

// 문제 1. 모든 숫자에 5를 더한 배열 만들기
const map1 = numbers.map(num=>num+5); 
console.log(map1)
// 문제 2. 25보다 큰 숫자만 추출하기
const filter1 = numbers.filter(num=>num>25);
console.log(filter1)
// 문제 3. 모든 숫자를 10으로 나눈 배열 만들기
const map2 = numbers.map(num=>num/10);
console.log(map2)
// 문제 4. 20 이하의 숫자만 추출하기
const filter2= numbers.filter(num=>num<=20);
console.log(filter2)
// 문제 5. 각 숫자가 30보다 큰지 true, false로 나타내기
const map3=numbers.map(num=>num>30);
console.log(map3)