//let num = parseInt(prompt("Enter a number:"));

let num=6;
if (num > 1) {
    let isPrime = true;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            console.log("Not a prime number");
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(num + " Prime number");
    }

} else {
    console.log("Not a prime number");
}

// In the above code, we first check if the number is greater than 1, since prime numbers are defined as greater than 1.
// We initialize a variable `isPrime` to true, which will be used to determine if the number is prime or not.
// We then use a loop to check if the number is divisible by any integer from 2 up to (but not including) the number itself.
// If we find that the number is divisible by any of these integers, we log that it is not a prime number, 
// set `isPrime` to false, and break out of the loop.
// After the loop, if `isPrime` is still true, it means the number is a prime number, and we log that it is a prime number.
// If the initial check for `num > 1` fails, we log that it is not a prime number.  
// Finally, we call the function with a specific number (in this case, 6) to check if it is prime or not.
// Note: You can replace the value of `num` with any integer to check if it is a prime number or not.