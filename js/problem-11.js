// Problem 11: Remove Extra Spaces
// Write a program to remove extra spaces from a sentence.
let str = "   Hello   JS  ";
str = str.trim();
while (str.includes("  ")) {
  str = str.replaceAll("  ", " ");
}
console.log(str);
