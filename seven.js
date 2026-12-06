function fearNotLetter(str) {
  // Look at each letter one by one, stopping before the very last letter
  // (because the last letter has nothing after it to compare with).
  for (let i = 0; i < str.length - 1; i++) {
    
    // Every letter in JavaScript has a secret ID number in alphabetical order.
    // For example: a = 97, b = 98, c = 99, d = 100.
    // .charCodeAt() grabs that secret number for us.
    const currentNumber = str.charCodeAt(i);
    const nextNumber = str.charCodeAt(i + 1);

    // Since letters go in order, the next letter's number should just be 1 bigger.
    // If the jump is bigger than 1 (like jumping from 99 to 101), a letter was skipped!
    if (nextNumber - currentNumber > 1) {
      
      // Add 1 to find the skipped number (99 + 1 = 100),
      // and String.fromCharCode() turns that number back into a real letter ("d").
      return String.fromCharCode(currentNumber + 1);
    }
  }

  // If we checked every letter and nothing was skipped, return undefined.
  return undefined;
}
