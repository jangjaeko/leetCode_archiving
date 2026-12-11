/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
  if (x < 0) return false;

  let original = x;
  let reval = 0;
  while (x > 0) {
    const digit = x % 10;
    reval = reval * 10 + digit;
    x = Math.floor(x / 10);
    console.log(reval);
  }

  if (reval === original) return true;
  else return false;
};

console.log(isPalindrome(121));
