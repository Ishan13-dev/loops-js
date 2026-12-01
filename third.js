/**
 * Repeat a String
 * Repeats a given string a specified number of times using a manual loop
 * (without relying on String.prototype.repeat()).
 */

/**
 * Repeats `str` `num` times and returns the concatenated result.
 * Returns an empty string ("") if `num` is less than or equal to 0.
 *
 * HOW IT WORKS:
 * 1. `repeatedStr` starts as `""` (empty string).
 * 2. If `num` is 0 or negative (e.g., -2), the condition `i < num` is immediately false
 *    on the first check (`0 < -2` -> false), so the loop is skipped and `""` is returned.
 * 3. For positive numbers, the loop runs `num` times (from `i = 0` to `num - 1`),
 *    concatenating `str` onto `repeatedStr` on each pass.
 *
 * @param {string} str - The string to repeat.
 * @param {number} num - The number of times to repeat the string.
 * @returns {string} The repeated string, or "" if num <= 0.
 */
function repeatStringNumTimes(str, num) {
  let repeatedStr = "";

  for (let i = 0; i < num; i++) {
    repeatedStr += str;
  }

  return repeatedStr;
}

// ==========================================
// Example Usage & Test Cases
// ==========================================

console.log(repeatStringNumTimes("*", 3));    // Expected Output: "***"
console.log(repeatStringNumTimes("abc", 3));  // Expected Output: "abcabcabc"
console.log(repeatStringNumTimes("abc", 4));  // Expected Output: "abcabcabcabc"
console.log(repeatStringNumTimes("abc", 1));  // Expected Output: "abc"
console.log(repeatStringNumTimes("*", 8));    // Expected Output: "********"
console.log(repeatStringNumTimes("abc", -2)); // Expected Output: ""
console.log(repeatStringNumTimes("abc", 0));  // Expected Output: ""
