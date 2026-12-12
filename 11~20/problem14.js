/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function (strs) {
  if (!strs || strs.length === 0) return "";
  let result = strs[0].split("");

  for (let i = 1; i < strs.length; i++) {
    let s = strs[0].split("");
    let ss = strs[i].split("");
    let temp = [];
    if (s[0] !== ss[0]) {
      return "";
    }
    for (let j = 0; j < ss.length; j++) {
      if (s[j] === ss[j]) {
        temp.push(s[j]);
      } else break;
    }
    if (temp.length < result.length) {
      result = temp;
    }
  }
  return result.join("");
};
console.log(longestCommonPrefix(["flower", "flow", "flight"]));

// var longestCommonPrefix2 = function (strs) {
//   if (!strs || strs.length === 0) return "";

//   for (let i = 0; i < strs[0].length; i++) {
//     const char = strs[0][i];

//     for (let j = 1; j < strs.length; j++) {
//       if (i === strs[j].length || strs[j][i] !== char) {
//         return strs[0].substring(0, i);
//       }
//     }
//   }

//   return strs[0];
// };
// // console.log(longestCommonPrefix2(["cir", "car"]));
// const ex = ["asdf", "asdf"];
// console.log(ex[0][2]);
