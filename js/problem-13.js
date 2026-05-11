// Problem 13: Count Digits in a String
// Write a program to count how many digits (0–9) are in a given string.
let str = "abc123xyz45";
let count = 0;
for (let i = 0; i < str.length; i++) {
  let chr = str[i];

  if (chr >= "0" && chr <= "9") {
    count++;
  }
}
console.log(count);
