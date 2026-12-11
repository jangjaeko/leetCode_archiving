/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    let diff = target - nums[i];
    if (seen.has(diff)) {
      // includes 대신 Map에서 확인
      return [seen.get(diff), i]; // diff가 있던 인덱스는 어디서 꺼낼까요?
    }
    seen.set(nums[i], i); // 지금 숫자를 Map에 저장 (값 → 인덱스)
  }
};

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 2, 4], 6)); // [1, 2]
console.log(twoSum([3, 3], 6)); // [0, 1]
