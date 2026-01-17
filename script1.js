/* let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);
console.log(fruits[2]);
 */
/* let numbers = [10, 20, 30, 40];

console.log(numbers.length); */
/* let colors = ["Red", "Blue"];

colors.push("Green");
console.log(colors); */
/* let animals = ["Dog", "Cat", "Lion"];

animals.pop();
console.log(animals); */
/* let marks = [50, 60, 70];

for (let i = 0; i < marks.length; i++) {} */
/* Given an array of numbers, calculate the total sum.
Input
[10, 20, 30, 40] */
/* Count how many even and odd numbers are in an array. 
Input
[1, 2, 3, 4, 5, 6]*/
/* let arr = [1, 2, 3, 4, 5, 6];

let even = 0;
let odd = 0;

arr. */
/* Check if a Variable is an Array
Question
Check whether the given variable is an array.
Solution */
/* let data = [1, 2, 3];

console.log(Array.isArray(data));
let data1 = [1, 2, 3];

console.log(Array.isArray(data1));
 */
/* Add Elements to Start and End
Question
Add "Apple" at the start and "Mango" at the end.
Input
["Banana"] 
Solution*/
/* let fruits = ["Banana"];

fruits.push("Mango");

console.log(fruits); */
/* Remove First and Last Element
Question
Remove first and last element from the array.
Input
[10, 20, 30, 40]
Solution */
/* let arr = [10, 20, 30, 40];

arr.shift();
arr.pop();
console.log(arr); */
/* Copy Part of an Array
Question
Copy elements from index 1 to 3 (not inclusive).
Input
["A", "B", "C", "D"]
Solution */
/* let letters = ["A", "B", "C", "D"];

let part = letters.slice(1, 3);
console.log(part); */
/* Merge Two Arrays
Question
Merge two arrays into one.
Solution */
/* let a = [1, 2];
let b = [3, 4];

let merged = a.concat(b);
console.log(merged); */
/* Reverse an Array (Using Only Allowed Methods)
Question
Reverse the array using only allowed methods.
Input
[1, 2, 3] 
Solution*/
/* let arr = [1, 2, 3];
let reversed = [];

while (arr.length > 0) {
    reversed.push(arr.pop());
}

console.log(reversed); */
/* Check if Value Exists
Question
Check whether "JS" exists
Input
["HTML", "CSS", "JS"] */
/* let skills = ["HTML", "CSS", "JS"];

console.log(skills.includes("JS")); */
/* Count Elements in Array
Question
Find total number of elements.
Solution */
/* let items = ["Pen", "Book", "Bag"];

console.log(items.length); */
/* Rotate Array by One (Left)
Question
Rotate array left by one position.
Input
[10, 20, 30, 40]
 */
/* let arr = [10, 20, 30, 40];

arr.push(arr.shift());
console.log(arr); */
/* Convert Array to String
Question
Convert array to string with -
Input
["A", "B", "C"]
Solution */
/* let letters = ["A", "B", "C"];

let result = letters.join("-");
console.log(result); */
/* Clone an Array
Question
Create a shallow copy of an array.
Solution */
/* let original = [1, 2, 3];

let copy = original.slice(0, 1);
console.log(copy); */
/* slice() copies part of an array
it does not change the original array
syntax
array.slice(starIndex, endIndex)
endIndex is not included */
/* Slice the Whole Array (Clone) 
*/
/* let arr = [10, 20, 30, 40];

let copy = arr.slice();
console.log(copy); */
/* let arr = ["A", "B", "C", "D"];

let result = arr.slice(1);
console.log(result); */
/* Slice with Start and End Index
Code */
/* let arr = ["A", "B", "C", "D"];

let result = arr.slice(1, 3);
console.log(result); */
/* Slice Using length
Code */
/* let arr = [5, 10, 15, 20, 25];

let lastTwo = arr.slice(arr.length - 2);
console.log(lastTwo); */
/* Add Array Inside Another Array
Question
Add [4,5] to [1,2,3].
Solution */
/* let a = [1, 2, 3];

a.push([4, 5]);
console.log(a); */
/* Combine Multiple Arrays
Question
Combine 3 arrays.
Solution */
/* let a = [1];
let b = [2];
let c = [3];

let result = a.concat(b, c);
console.log(result); */
/* Empty an Array
Question
Remove all elements from an array.
Solution */
let arr = [1, 2, 3];

while (arr.length > 0) {
    arr.pop();
}

console.log(arr);