// Problem 5: Find a Character Occurrence
// Write a program to count how many times a given character appears in a string.
let str = "Programming";
let find = "r";
let count = 0;

for (let i = 0; i < str.length; i++) {
  if (str[i] === find) {
    count++;
  }
}
console.log(count);
