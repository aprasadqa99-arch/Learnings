
// In summary, destructuring is a powerful feature in JavaScript that allows us to extract values from arrays and 
// objects in a more concise and readable way.
// It can be used for swapping values, extracting values from arrays and objects, and even for function parameters.
// destructuring is a convenient way of extracting multiple values from data stored in objects and arrays.


// swapping values of a and b using destructuring assignment

let a=1;
let b=2;

[a,b] = [b,a];

console.log("a value:", a); // expected output: 2
console.log("b value:", b); // expected output: 1

// destructuring an array allows us to unpack values from arrays into distinct variables. 
// This can be particularly useful for swapping values or for extracting values from an array without needing to access them by index.
const numbers = [1, 2, 3, 4, 5];

[numbers[0], numbers[1]] = [numbers[1], numbers[0]];

console.log("numbers array:", numbers); // expected output: [2, 1, 3, 4, 5]

// array destructuring

const colours = ["red", "green", "blue", "yellow", "orange"];

const [firstcolour, secondcolour, ...othercolours] = colours;

console.log("first colour:", firstcolour); // expected output: "red"
console.log("second colour:", secondcolour); // expected output: "green"
console.log("other colours:", othercolours); // expected output: ["blue", "yellow", "orange"]

// object destructuring

const person = {
    name: "John",
    age: 30,
    city: "New York"
};

const person2 = {
    name: "Jane",
    age: 25,
    city: "Los Angeles"
};
const {name, age, city} = person2;

console.log("name:", name); // expected output: "John"
console.log("age:", age); // expected output: 30
console.log("city:", city); // expected output: "New York"  

// object destructuring allows us to extract properties from objects and assign them to variables. 
// This can be particularly useful for working with complex objects or for extracting specific properties 
// without needing to access them by their keys.



// function parameter destructuring

function displayPerson({name, age, city}) {
    console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
}

displayPerson(person2); // expected output: Name: Jane, Age: 25, City: Los Angeles
