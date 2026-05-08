

// var This is a function-scoped and global variable, and can be reassigned.
// let This is a block-scoped variable and global, and can be reassigned.
// const This is a block-scoped constant and global, and cannot be reassigned.


var a=10;

function add(a, b){
    var b=20;
    console.log("The sum is a+b", a+b);
    console.log("The value of a inside the function is a:", a);
    console.log("The value of b inside the function is b:", b);
}
add(20,30);

console.log("The value of a is a:", a);
//console.log("The value of b is b:", b); // This will throw an error because b is not defined in this scope.

//----------------------------------------------------------------------------------------------------------------------
console.log("-----------------------------------------------------------------------------------------------------------");

function test(){
    var x = 10;
    console.log("The value of x inside the function is x:", x); // Accessible because of function scope
}

test();

//console.log("The value of x outside the function is x:", x); // Error (outside function)
//x is accessible only inside the function, Not accessible outside

//----------------------------------------------------------------------------------------------------------------------
console.log("-----------------------------------------------------------------------------------------------------------");

function demo() {
  if (true) {
    var Y = 20;
  }

  console.log(Y); // ✅ works
}

demo();

// 👉 Even though Y is inside { }, it is still accessible outside the block
//👉 Because var ignores block scope