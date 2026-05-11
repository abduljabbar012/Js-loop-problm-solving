// Problem 1: Count Characters in a String
// Write a program to count how many characters are in a given string (without using .length directly inside the loop).

let str = "hello world";
let count = 0;
for (let i = 0; i < str.length; i++) {
  count++;
}
console.log(count);
