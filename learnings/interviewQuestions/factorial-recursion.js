// We want to calculate the factorial of a number using recursion. 
// The factorial of a number n is the product of all positive integers less than or equal to n. 
// For example, the factorial of 5 (denoted as 5!) is 5 * 4 * 3 * 2 * 1 = 120. 
// The base case for the factorial function is when n is 0, as the factorial of 0 is defined to be 1.
function factorial(n){
// We check if n is 0, which is the base case for our recursive function. If n is 0, we return 1.
    if (n===0) return 1;// base case
// If n is not 0, we return n multiplied by the result of calling the factorial function with n-1.
// This is the recursive case, where we break down the problem into smaller instances until we reach the base case.
// For example, if we call factorial(5), it will compute 5 * factorial(4), which will compute 4 * factorial(3), 
// and so on, until it reaches factorial(0) which returns 1. The results will then be combined as follows:
// factorial(5) = 5 * factorial(4)
// factorial(4) = 4 * factorial(3)
// factorial(3) = 3 * factorial(2)
// factorial(2) = 2 * factorial(1)
// factorial(1) = 1 * factorial(0)
// factorial(0) = 1 (base case)

    return n*factorial (n-1);

}

console.log(factorial(5))
// In the above code, we define a function called `factorial` that takes a single argument `n`.
// The function uses recursion to calculate the factorial of `n`.
// We check if `n` is 0, which is the base case for our recursive function. If `n` is 0, we return 1.
// If `n` is not 0, we return `n` multiplied by the result of calling the `factorial` function with `n-1`.
// Finally, we call the `factorial` function with the argument 5 and log the result, which should output 120.