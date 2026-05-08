// We want to print the first 'n' numbers in the Fibonacci sequence. The Fibonacci sequence is defined as follows:
// F(0) = 0
// F(1) = 1
// F(n) = F(n-1) + F(n-2) for n > 1 

let a =0, b =1;
// We initialize two variables 'a' and 'b' to represent the two most recent numbers in the Fibonacci sequence.
let n=10;
//  We set 'n' to 10, which means we want to print the first 10 numbers in the Fibonacci sequence.
for(let i=1; i<=n; i++){
//  We use a loop that runs from 1 to 'n' (inclusive) to generate and print the Fibonacci numbers.
    console.log(a);
// Inside the loop, we first print the current value of 'a', which is the next number in the Fibonacci sequence.
    let temp =a;
// We then calculate the next Fibonacci number by adding 'a' and 'b', and we store the current value of 'a' in a 
// temporary variable 'temp'.
    a =b;
// We update 'a' to be the value of 'b', which is the next number in the sequence.   
    b =temp + b;
// We update 'b' to be the sum of 'temp' (the old value of 'a') and 'b', which gives us the next number in the sequence.
}


// In the above code, we define two variables 'a' and 'b' to represent the two most recent numbers in the Fibonacci sequence.
