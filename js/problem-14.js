// Problem 14: String Without Vowels
// Write a program to remove all vowels from a string.
let str = "Hello";
let count = "";

for (let i = 0; i < str.length; i++) {
  let chr = str[i];

  if (chr !== "a" && chr !== "e" && chr !== "i" && chr !== "o" && chr !== "u") {
    count += str[i];
  }
}
console.log(count);
