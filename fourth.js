/**
 * Sentence Analyzer
 * Analyzes a given text string to count vowels, consonants, punctuation marks,
 * and total words using string iteration (`for...of`) and whitespace handling.
 */

// ==========================================
// 1. Vowel Counter
// ==========================================

/**
 * Counts the number of English vowels (a, e, i, o, u) in a sentence.
 *
 * HOW IT WORKS:
 * Converting `sentence` with `.toLowerCase()` before looping ensures uppercase
 * vowels (like 'A' in "Apples") are matched against the lowercase `vowels` lookup string.
 *
 * @param {string} sentence - The input sentence to analyze.
 * @returns {number} The total count of vowels.
 */
function getVowelCount(sentence) {
  const vowels = "aeiou";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

const vowelCount = getVowelCount("Apples are tasty fruits");
console.log(`Vowel Count: ${vowelCount}`); 
// Expected Output: "Vowel Count: 7"

// ==========================================
// 2. Consonant Counter
// ==========================================

/**
 * Counts the number of English consonants in a sentence.
 * Spaces, digits, and punctuation marks are naturally ignored because they are
 * not present in the `consonants` lookup string.
 *
 * @param {string} sentence - The input sentence to analyze.
 * @returns {number} The total count of consonants.
 */
function getConsonantCount(sentence) {
  const consonants = "bcdfghjklmnpqrstvwxyz";
  let count = 0;

  for (const char of sentence.toLowerCase()) {
    if (consonants.includes(char)) {
      count++;
    }
  }
  return count;
}

const consonantCount = getConsonantCount("Coding is fun");
console.log(`Consonant Count: ${consonantCount}`); 
// Expected Output: "Consonant Count: 7"

// ==========================================
// 3. Punctuation Counter
// ==========================================

/**
 * Counts common punctuation characters in a sentence.
 *
 * @param {string} sentence - The input sentence to analyze.
 * @returns {number} The total count of punctuation marks.
 */
function getPunctuationCount(sentence) {
  const punctuations = ".,!?;:-()[]{}\"'–";
  let count = 0;

  for (const char of sentence) {
    if (punctuations.includes(char)) {
      count++;
    }
  }
  return count;
}

const punctuationCount = getPunctuationCount("WHAT?!?!?!?!?");
console.log(`Punctuation Count: ${punctuationCount}`); 
// Expected Output: "Punctuation Count: 9"

// ==========================================
// 4. Word Counter
// ==========================================

/**
 * Counts the number of words in a sentence, safely handling empty strings,
 * leading/trailing spaces, and multiple consecutive spaces between words.
 *
 * HARD STEP EXPLANATION (Handling Multiple Spaces):
 * - If a string has two spaces in a row (e.g., `"hello  world"`), `.split(" ")`
 *   produces `["hello", "", "world"]`.
 * - Checking `if (word !== "")` skips those empty string artifacts so double spaces
 *   are not accidentally counted as extra words.
 *
 * @param {string} sentence - The input sentence to analyze.
 * @returns {number} The total word count.
 */
function getWordCount(sentence) {
  // Guard clause: return 0 immediately if the string is empty or only whitespace
  if (sentence.trim() === "") {
    return 0;
  }

  const words = sentence.trim().split(" ");
  let count = 0;

  for (const word of words) {
    if (word !== "") {
      count++;
    }
  }

  return count;
}

const wordCount = getWordCount("I love freeCodeCamp");
console.log(`Word Count: ${wordCount}`); 
// Expected Output: "Word Count: 3"
