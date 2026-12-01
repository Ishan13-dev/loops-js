/**
 * Checks if the first string in the array contains all the letters
 * of the second string, ignoring case.
 *
 * @param {string[]} arr - An array containing two strings: [target, test].
 * @returns {boolean} True if all letters in test are present in target, false otherwise.
 */
function mutation(arr) {
  const target = arr[0].toLowerCase();
  const test = arr[1].toLowerCase();

  for (let i = 0; i < test.length; i++) {
    if (!target.includes(test[i])) {
      return false;
    }
  }

  return true;
}

// Example usage & test cases
console.log(mutation(["hi", "ih"]));         // true
console.log(mutation(["hello", "Hello"]));   // true
console.log(mutation(["hello", "hey"]));     // false
console.log(mutation(["Alien", "line"]));    // true
