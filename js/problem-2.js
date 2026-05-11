// Write a program that reverses a given string.
// Hint: Use a loop to add each character to a new string in reverse order.
let str = "world";
let reversed = "";
for (let i = str.length - 1; i >= 0; i--) {
  reversed += str[i];
  console.log(reversed);
}
