

function outerFunction(){

    let outerVariable = "I am from the outer function";

    function innnerFunction(){
        console.log(outerVariable);

    }
    return innnerFunction;
}

const myClosure = outerFunction();

myClosure(); // Output: I am from the outer function

// In this example, `outerFunction` defines a variable `outerVariable` and an inner function `innnerFunction` 
// that accesses this variable. When `outerFunction` is called, it returns the `innnerFunction`, 
// which retains access to the `outerVariable` even after `outerFunction` has finished executing. 
// This is a demonstration of a closure in JavaScript, where the inner function has access to the variables of its outer function.  
// When `myClosure` is called, it executes `innnerFunction`, which logs the value of `outerVariable`, 
// showing that the inner function has access to the outer function's scope.
