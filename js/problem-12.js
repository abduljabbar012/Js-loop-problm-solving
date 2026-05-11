// Problem 12: Find Longest Word
// Write a program to find the longest word in a sentence.
let str = "i love programming";
let word = str.split(" ");
let longestWord = "";
for (let i = 0; i < word.length; i++) {
  if (word[i].length > longestWord.length) {
    longestWord = word[i];
  }
}
console.log(longestWord);
