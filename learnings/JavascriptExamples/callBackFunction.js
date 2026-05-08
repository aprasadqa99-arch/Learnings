

function mainfunction(callback, name) {
    console.log("Hello " + name);
    callback();

}

function secondfunction(){
    console.log("I am from second function");    
}

mainfunction(secondfunction, "Prasad");

//callback function is a function that is passed as an argument to another function and is executed after some operation is completed. 
// It allows us to handle asynchronous operations and ensures that certain code is executed only after a specific task is finished.
//  In the above example, `secondfunction` is a callback function that is passed to `mainfunction`. When `mainfunction` is called, 
// it first prints a greeting message and then calls the `callback` function, which in this case is `secondfunction`, resulting in 
// the output "I am from second function".

// In JavaScript, callback functions are commonly used in scenarios such as event handling, asynchronous programming
//  (e.g., with promises or async/await), and when working with APIs. 
// They allow developers to write more flexible and modular code by enabling functions to be passed around as first-class citizens. 
