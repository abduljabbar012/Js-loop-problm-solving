// Problem 4: Convert String to Uppercase
// Write a program to convert a string to uppercase manually (without using .toUpperCase() inside loop).

let str = "hello";
let upperStr = "";

for (let i = 0; i < str.length; i++) {
  let code = str.charCodeAt(i);

  if (code >= 97 && code <= 122) {
    upperStr += String.fromCharCode(code - 32);
  } else {
    upperStr += str[i];
  }
}

console.log(upperStr);
