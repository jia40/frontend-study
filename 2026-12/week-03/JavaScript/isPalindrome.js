function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;
   

    // 1. while문으로 탐색
    while(left<right){
        if(str[left]!==str[right]){
            return false;
            
        }
        right--;
        left++;
    }
    return true;

    // 2. 두 문자가 다르면 false 반환

    // 3. 포인터 이동

    // 4. 모든 비교를 통과했다면 true 반환
}

console.log(isPalindrome("level")); // true
console.log(isPalindrome("radar")); // true
console.log(isPalindrome("hello")); // false
console.log(isPalindrome("abba"));  // true
console.log(isPalindrome("a"));     // true

// 시간복잡도: O(n)
// 추가 공간복잡도: O(1)