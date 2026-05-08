
//Var example:

function example() {
  var a = 10; // function scope

  if (true) {
    var b = 20; // ❗ still function scope (not block)
    console.log("The value of a, b:", a, b); // ✅ works
  }

  console.log("This is the value of a:", a); // ✅ works
  console.log("This is the value of b:", b); // ✅ works (important!)
}

example();

//Let example:

function exampleLet() {
  let x = 30; // function scope

  if (true) {
    let y = 40; // block scope
    console.log("This is the value of x, y:", x, y); // ✅ works
  }

  console.log("This is the value of x:", x); // ✅ works
  //console.log("This is the value of y:", y); // ❌ Error (y is not defined in this scope)
    console.log("The y value is not printing because out of the scope"); // ❌ Error

}
exampleLet();

// Const:

function exampleConst() {
  const A = 50; // function scope

  if (true) {
    const B = 60; // block scope
    console.log(A, B); // ✅ works
  }

  console.log(A); // ✅ works
  //console.log(B); // ❌ Error
}

exampleConst();
