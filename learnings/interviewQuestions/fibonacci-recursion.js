// We want to print the first 'n' numbers in the Fibonacci sequence. The Fibonacci sequence is defined as follows:
// F(0) = 0
// F(1) = 1
// F(n) = F(n-1) + F(n-2) for n > 1 
function fibonacci(n){
// The base cases for the Fibonacci function are when n is 0 or 1. If n is 0, we return 0, and if n is 1, we return 1.
    if(n<=1) return n;
//  If n is greater than 1, we return the sum of the results of calling the Fibonacci function with n-1 and n-2.
// This is the recursive case, where we break down the problem into smaller instances until we reach the base cases.
// For example, if we call fibonacci(5), it will compute fibonacci(4) + fibonacci(3), which will compute fibonacci(3) + fibonacci(2) + fibonacci(2) + fibonacci(1), and so on, until it reaches the base cases. The results will then be combined as follows:
// fibonacci(5) = fibonacci(4) + fibonacci(3)   
    return fibonacci(n-1)+fibonacci(n-2);
}
// In the above code, we define a function called `fibonacci` that takes a single argument `n`.
// The function uses recursion to calculate the nth number in the Fibonacci sequence.
// We check if `n` is less than or equal to 1, which are the base cases for our recursive function. If `n` is 0, we return 0, and if `n` is 1, we return 1.
// If `n` is greater than 1, we return the sum of the results of calling the `fibonacci` function with `n-1` and `n-2`, which breaks down the problem into smaller instances until we reach the base cases. 
console.log(fibonacci(9));