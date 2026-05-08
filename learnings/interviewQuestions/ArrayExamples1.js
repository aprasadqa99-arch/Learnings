let fruits = ["apple", "banana", "orange", "grape", "pear"];

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


let result = fruits.slice(2,5);
console.log("The sliced array", result);
// slice() method to return a shallow copy of a portion of an array into a new array object selected from start to end 
// (end not included) where start and end represent the index of items in that array. 
// The original array will not be modified.   


//-------------------------------------------------------------------------------------------------------------------------------------------

let result1 = numbers.splice(5);

console.log("The spliced array", result1);
console.log("The original array after splicing", numbers);

// splice() method to change the contents of an array by removing or replacing existing elements and/or adding new elements in place. 
// The original array will be modified.
// splice() method takes three parameters: the starting index, the number of elements to remove, and the elements to add (optional).
// In this example, we are starting at index 2 and removing all elements from that index to the end of the array. 
// The resulting spliced array will contain the removed elements, while the original array will be modified to only include the remaining elements.

//--------------------------------------------------------------------------------------------------------------------------------------------------------

// concat() method to merge two or more arrays. This method does not change the existing arrays, but instead returns a new array.

let num1 = [1, 2, 3, 4, 5];

let num2 = [6, 7, 8, 9, 10];

let combined = num1.concat(num2);

console.log("The combined array", combined);


//-----------------------------------------------------------------------------------------------------------------------------------------------------

// sort() method to sort the elements of an array in place and return the sorted array. 
// The default sort order is ascending, built upon converting the elements into strings, 
// then comparing their sequences of UTF-16 code units values.

fruits.sort();
console.log("The sorted array", fruits);

// sort() method can also take a compare function as an argument to specify the sort order.

numbers.sort((a, b) => b - a);
console.log("The sorted array in descending order", numbers);   

// In this example, we are sorting the numbers array in descending order by providing a compare function that subtracts b from a.
// The compare function takes two arguments (a and b) and returns a negative value if a should come before b,
// a positive value if a should come after b, and 0 if they are equal.

//------------------------------------------------------------------------------------------------------------------------------------------------------
// reverse() method to reverse the order of the elements in an array in place. 
// The first array element becomes the last, and the last array element becomes the first.

fruits.reverse();

console.log("The reversed array", fruits);

numbers.reverse();

console.log("The reversed array", numbers); 

//-------------------------------------------------------------------------------------------------------------------------------------------------------

// Join() method to join all elements of an array into a string and returns this string.


console.log(typeof fruits);
console.log(typeof numbers);

fruits.join(", ");

console.log("The joined string", fruits.join(", "));

console.log("The fruits array", fruits);

fruits.join(" ");
console.log("The joined string", fruits.join(" "));

numbers.join(" - ");

console.log("The joined string", numbers.join(" - "));

//--------------------------------------------------------------------------------------------------------------------------------------------------------

// every() method to test whether all elements in the array pass the test implemented by the provided function.
// It returns a Boolean value.  

numbers.every(number => number % 2 === 0);

console.log("Are all numbers even?", numbers.every(number => number % 2 === 0));

// --------------------------------------------------------------------------------------------------------------------------------------------------------
// some() method to test whether at least one element in the array passes the test implemented by the provided function.
// It returns a Boolean value.


numbers.some(number => number % 2 === 0);

console.log("Is there at least one even number?", numbers.some(number => number % 2 === 0));
