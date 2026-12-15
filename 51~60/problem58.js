/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
  let arr = s.trim().split(" ");
  console.log(arr);
  return arr.at(-1).length;
};

const s = "  fly me   to   the moon  ";
console.log(lengthOfLastWord(s));
