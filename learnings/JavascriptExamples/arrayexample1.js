let myarr = [10,20,30,40,50];

console.log(myarr);


myarr.push(60); // adds 60 to the end of the array

console.log(myarr);

myarr.unshift(5); // adds 5 to the beginning of the array

console.log(myarr);

let last = myarr.pop(); // removes the last element (60) and returns it

console.log(last);
console.log(myarr);

let first = myarr.shift(); // removes the first element (5) and returns it

console.log(first);
console.log(myarr);

let size = myarr.length; // gets the number of elements in the array
console.log(size);
