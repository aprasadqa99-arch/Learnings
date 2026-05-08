
//Global Scope → x Declared outside the function, Accessible everywhere (inside and outside function)
//Function Scope → y Declared inside the function, Accessible only inside the function
//Outer variables → accessible inside
//Inner variables → NOT accessible outside
//Same variable name → inner overrides outer


let x=100;
function multiply(){    
    let y=200;
    console.log("The product is x*y", x*y);
    console.log("The value of x inside the function is x:", x);
    console.log("The value of y inside the function is y:", y);
}

multiply();
console.log("The value of x is x:", x);
//console.log("The value of y is y:", y); // This will throw an error because y is not defined in this scope.

//----------------------------------------------------------------------------------------------------------------------
console.log("-----------------------------------------------------------------------------------------------------------");


function test(){
    let X=50; // This x is different from the global x, it is a local variable to the function test

    if(true){
        let Y=30; // block scope variable, accessible only within this if block.
        console.log("The value of Y inside the if block is Y:", Y); // Accessible because of block scope
        console.log("The value of X inside the if block is X:", X); // Accessible because of function scope
    }

    console.log("The value of x inside the function is x:", x); // Accessible because of function scope
    //console.log("The value of y inside the function is y:", y); // This will throw an error because y is not defined in this scope.
}

test();

//------------------------------------------------------------------------------------------------------------------------------------------------------------------------

function compare() {
  if (true) {
    var A = 10;
    let B = 20;
    console.log("Inside block - A:", A); // ✅ works
    console.log("Inside block - B:", B); // ✅ works
  }

  console.log(A); // ✅ works
  //console.log(B); // ❌ Error
}

compare();