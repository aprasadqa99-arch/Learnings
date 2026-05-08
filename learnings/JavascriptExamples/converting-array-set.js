
// converting array to set

let arry = [1,2,3,4,4,2];

let unique = [...new Set(arry)];

console.log(unique);

// converting set to array

let mySet = new Set([5,6,7,4])

let arr =  Array.from(mySet)

console.log(mySet);
console.log(arr);