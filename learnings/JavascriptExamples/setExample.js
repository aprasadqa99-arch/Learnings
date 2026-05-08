
// Set is a collection of unique values.
// A Set can hold any type of value, whether primitive or object references.
// Sets are useful when you want to store a collection of unique items and need to perform operations like adding, 
// deleting, or checking for the presence of an item efficiently.

// In JavaScript, a Set is implemented as an object that stores unique values of any type. 
// It provides methods for adding, deleting, and checking for the presence of items, 
// as well as properties to get the size of the Set.  

let nums = new Set([1, 2, 3, 4, 3, 5, 1]);
console.log(nums);

//for loop
for(let num of nums){
    console.log("Using for loop", num)
}

//forEach

nums.forEach((n)=>{
    console.log("using forEach", n)
});


let text = new Set("automation");
console.log(text);

let numbers = new Set();

numbers.add(1);
numbers.add(6);
numbers.add(99);
numbers.add("hello");
console.log(numbers);

numbers.delete(6);
console.log(numbers);
console.log(numbers.has(99));
console.log(numbers.has(6));
console.log(numbers.size);

numbers.clear();
console.log(numbers);