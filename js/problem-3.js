// Write a program to count how many vowels (a, e, i, o, u) are in a given string.
let str = "Hello";
str = str.toLowerCase();

let count = 0;
for (let i = 0; i < str.length; i++) {
  let ch = str[i];
  if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
    count++;
  }
}
console.log(count);
