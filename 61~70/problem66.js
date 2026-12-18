/**
 * @param {number[]} digits
 * @return {number[]}
 */
// var plusOne = function (digits) {
//   let arr = Number(digits.join("")) + 1;
//   return arr.toString().split("").map(Number);
// };
var plusOne = function (digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] !== 9) {
      digits[i] = digits[i] + 1;
      return digits;
    } else {
      digits[i] = 0;
    }
  }

  return [1, ...digits];
};

console.log(plusOne([9, 9, 9, 9]));

// let a = [4, 3, 2, 1].join("");
// let b = Number(a) + 1;
// console.log(b.toString().split(""));

// var plusOne1 = function (digits) {
//   for (let i = digits.length - 1; i >= 0; i--) {
//     if (digits[i] < 9) {
//       digits[i]++; // +1 하고
//       return digits; // 끝
//     }

//     digits[i] = 0; // 9이면 0으로 바꾸고 carry 계속
//   }

//   // 여기까지 왔다는 건 전부 9였다는 뜻
//   digits.unshift(1);
//   return digits;
// };
