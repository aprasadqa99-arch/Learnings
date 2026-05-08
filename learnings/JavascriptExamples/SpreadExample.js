
//array example
// The spread operator in JavaScript is a powerful syntax that allows you to 
// expand elements of an iterable (like an array or object) into individual elements.
// It is denoted by three dots (...). The spread operator can be used in various contexts,
//  such as function calls, array literals, and object literals.
// When used in a function call, the spread operator allows you to pass an array of arguments as individual arguments to the function.
// In array literals, it can be used to create a new array by combining existing arrays or adding new elements.
// In object literals, it can be used to create a new object by copying properties from existing objects or adding new properties.  
//Use: Expands elements (array/object → individual values)
let numbers = [1, 2, 3];

let maximum = Math.max(...numbers);

console.log("Maximum number is", maximum);

//---------------------------------------------------------------------------------------------------------------------------

let name = "andhugula";

let chars = [...name];
console.log(chars.join('-'));

//-------------------------------------------------------------------------------------------------------------------------------

let arr1 = [1,2,3];
let arr2 = [4,5,6];

// Using spread operator to combine arrays

let combinedArr = [...arr1,...arr2];

console.log(combinedArr);

// Using spread operator to add new elements to an array    

let newArr = [...arr1, 7, 8, 9];
console.log(newArr);

//-----------------------------------------------------------------------------------------------------------------------------------

const user = {name: "sagar", age:25};

const updatedUser = {...user, city: "Pune"};

console.log(updatedUser);

let a = {x:1, y:2};

let b = {y:3, z:4};

let mergedObj = {...a, ...b};

console.log(mergedObj);