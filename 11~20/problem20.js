/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const map = {
    ")": "(",
    "}": "{",
    "]": "[",
  };
};

// console.log("()[]{}");

// 순서대로 열렸다가 순서대로 닫히기 떄문
// arr.pop 이 마지막 요소를 제거하면서 반환하기 때문에, 스택의 마지막 요소가 현재 닫는 괄호와 짝이 맞는지 확인할 수 있다

var isValid2 = function (s) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };

  for (let char of s) {
    if (char in pairs) {
      // 객체에서 키 값을 찾는 거라서 닫는 괄호인지 찾는것

      if (stack.pop() !== pairs[char]) return false;
    } else {
      stack.push(char);
    }
    console.log("char:", char, "stack:", stack);
  }

  return stack.length === 0;
};
console.log(isValid2("{[}]"));
console.log(isValid2("([)]"));
