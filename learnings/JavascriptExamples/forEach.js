
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];


nums.forEach((n,i,num)  => {
    console.log(n, i, nums);
});

nums.filter(n => n%2 ===0)
    .forEach(n =>{
    console.log(n); 
});

nums.filter(n => n%2===0)
    .map(n => n*2)
    .forEach(n =>{
    console.log(n);
    });

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

num.forEach((n) =>{
    if(n%2 ===0){
        console.log(n);
    }
})

// In the above code, we have an array of numbers from 1 to 10. 
// We use the `forEach` method to iterate over each element in the array and log the number, its index, and the entire array.
// We also demonstrate how to use `filter` to select only the even numbers from the array, 
// and then use `forEach` to log those even numbers.
// Additionally, we show how to use `filter` to select even numbers, then use `map` to double those numbers, 
// and finally use `forEach` to log the doubled values.
// Finally, we have a simple example of using `forEach` to log only the even numbers from the original array.       