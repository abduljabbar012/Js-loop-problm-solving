// Problem 6: Check Palindrome
// Write a program to check whether a string is a palindrome (same forward and backward).
let str = "nayan";
let reversed = "";
for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
}
if (str === reversed) {
  console.log("Palindrome");
} else {
  console.log("Not  Palindrome");
}
