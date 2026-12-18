/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
  let i = 0;
  while (i * i <= x) {
    i++;
  }
  return i - 1;
};
console.log(mySqrt(4));

// var mySqrt = function(x) {
//     let left = 0;
//     let right = x;

//     while (left <= right) {
//         const mid = Math.floor((left + right) / 2);

//         if (mid * mid === x) {
//             return mid;
//         } else if (mid * mid < x) {
//             left = mid + 1;
//         } else {
//             right = mid - 1;
//         }
//     }

//     // left > right가 되면, right가 정답
//     return right;
// };
