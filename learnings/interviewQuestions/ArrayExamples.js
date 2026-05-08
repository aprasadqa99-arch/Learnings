
let fruits = ["Blueberry", "Apple", "Banana", "Orange", "Grape"];

// reverse the array using unshift method:      

console.log("The original list", fruits);

fruits.unshift("kiwi"); // adds "kiwi" to the beginning of the array

console.log("The new list", fruits);

fruits.push("mango"); // adds "mango" to the end of the array

console.log("The updated list", fruits);   

fruits.shift(); // removes the first element of the array

console.log("The list after removing the first element", fruits);

fruits.pop(); // removes the last element of the array

console.log("The list after removing the last element", fruits);

//map() method to create a new array with the results of calling a provided function on every element in the calling array.

let upperCaseFruits = fruits.map(fruit => fruit.toUpperCase());

console.log("The list of fruits in uppercase", upperCaseFruits);

let lowerCaseFruits = upperCaseFruits.map(fruit => fruit.toLowerCase());

console.log("The list of fruits in lowercase", lowerCaseFruits);

let numbers = [1, 2, 3, 4, 5,6,7,8,9,10, 1, 2, 3, 4, 5];

// filter() method to create a new array with all elements that pass the test implemented by the provided function.
let evenNumbers = numbers.filter(number => number %2 ===0);
console.log("The list of even numbers", evenNumbers);

// reduce() method to execute a reducer function on each element of the array, resulting in a single output value.

let sumNumbers = numbers.reduce((acc, ccu)=> acc +ccu,0); 
// acc is the accumulator that holds the accumulated value, ccu is the current value being processed in the array, 
// and 0 is the initial value of the accumulator. The reduce() method iterates through each element in the numbers array, 
// applying the provided function (acc + ccu) to accumulate the sum of all numbers in the array. 
// The final result is the total sum of the numbers, which is stored in the variable sumNumbers.
console.log("The sum of the numbers", sumNumbers);


// forEach() method to execute a provided function once for each array element.


fruits.forEach(fruit => {
console.log("The fruit is", fruit);
});

numbers.forEach(number =>{

    console.log("The number is", number);   
});

// find() method to return the value of the first element in the array that satisfies the provided testing function.
let foundFruit = fruits.find(fruit => fruit.startsWith("b"));
console.log("The first fruit that starts with 'b' is", foundFruit);

//endsWith method to check if a string ends with a specified substring. 
// It returns true if the string ends with the specified substring, and false otherwise.
let foundFruitlast = fruits.find(fruit => fruit.endsWith("e"));
console.log("The first fruit that ends with 'e' is", foundFruitlast);

let foundNumber = numbers.find(number => number > 5);
console.log("The first number that is greater than 5 is", foundNumber);

//indexOf() method to return the first index at which a given element can be found in the array, or -1 if it is not present.

let indexOfGrape = fruits.indexOf("grape");
console.log("The index of 'grape' is", indexOfGrape);

let indeOfNumber5 = numbers.indexOf(5);
console.log("The index of number 5 is", indeOfNumber5);

// findIndex() method to return the index of the first element in the array that satisfies the provided testing function.

let indexOfFruitWithA = fruits.findIndex(fruit => fruit.includes("a"));
console.log("The index of the first fruit that contains 'a' is", indexOfFruitWithA);

let indexOfNumberGreaterThan5 = numbers.findIndex(number => number === 2);
console.log("The index of the first number that is equal to 2 is", indexOfNumberGreaterThan5);


// includes() method to determine whether an array includes a certain value among its entries, returning true or false as appropriate.

let hasApple = fruits.includes("Apple");
console.log("Does the list of fruits include 'Apple'?", hasApple);

let hasNumber10  = numbers.includes(10);    
console.log("Does the list of numbers include 10?", hasNumber10);