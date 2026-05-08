
let fruits = ["apple", "mango", "banana", "orange", "pear", "strawberry"];

console.log("The total number of fruits: ", fruits);

console.log(fruits.toString()); // converts the array to a string

console.log(fruits.join()); // joins the array elements into a string with commas

console.log(fruits.join(" - ")); // joins the array elements into a string with " - " as separator

console.log(fruits.join(" ")); // joins the array elements into a string with space as separator

console.log(fruits.join(", ")); // joins the array elements into a string with commas (same as toString)


console.log("The total number of fruits: ", fruits);

console.log(fruits.unshift('grape')); // adds 'grape' to the beginning of the array

console.log("adds 'grape' to the beginning of the array:", fruits);

console.log(fruits.push('kiwi')); // adds 'kiwi' to the end of the array

console.log("adds 'kiwi' to the end of the array:", fruits);

console.log(fruits.shift()); // removes the first element ('grape') and returns it

console.log("removes the first element:", fruits);

console.log(fruits.pop()); // removes the last element ('kiwi') and returns it
console.log("removes the last element:", fruits);

fruits[1] = "blueberry"; // changes the second element to 'blueberry'
console.log("changes the second element:", fruits);

console.log("index of 'banana':", fruits.indexOf("banana")); // returns the index of 'banana' (2)

fruits.sort(); // sorts the array in alphabetical order
console.log("sorted array:", fruits); // sorts the array in alphabetical order

fruits.reverse(); // reverses the order of the array
console.log("reversed array:", fruits);

fruits.slice(2); // returns a new array with elements from index 2 to the end
console.log("sliced array (returns a new array with elements from index 2 to the end):", fruits.slice(2)); // returns a new array with elements from index 2 to the end 


fruits.slice(1,3); // returns a new array with elements from index 1 to 2 (3 is not included)
console.log("sliced array (returns a new array with elements from index 1 to 2 ):", fruits.slice(1,3)); // returns a new array with elements from index 1 to 2 (3 is not included)

fruits.splice(1,2); // removes 2 elements starting from index 1
console.log("spliced array (removes 2 elements starting from index 1):", fruits); // removes 2 elements starting from index 1

let num1 = [1,2,3,4,5];
let num2 = [6,7,8,9,10];

//console.log(num1.concat(num2)); // concatenates num1 and num2 into a new array

let num3 = num1.concat(num2); // concatenates num1 and num2 into a new array
console.log("concatenated array:", num3);

let num4 = ["A","B", "C", "D", "E"];

console.log("concatenated array:", num1.concat(num2, num4)); // concatenates num1, num2 and num4 into a new array
