/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (s) {
  const map = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };

  let arr = s.split("");
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    // console.log(map[arr[i]]);
    const current = map[arr[i]];
    const next = map[arr[i + 1]];

    if (next && next > current) {
      sum -= current;
    } else {
      sum += current;
    }
  }
  return sum;
};
console.log(romanToInt("MCMXCIV")); // 1994
