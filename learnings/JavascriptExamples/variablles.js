let fname ='Prasad';
const country = 'India';
var age= 35;

console.log('This is name',fname);
console.log('This is country', country);
console.log('This is age', age);

/*

Best practice (modern JavaScript):

Use const by default - 🔹 const cannot be changed or redeclared.

Use let if the value will change - 🔹 let can be updated but cannot be redeclared.

Avoid var - 🔹 var was used in older JavaScript.
            🔹 It can be redeclared and updated.
*/

var marks = 35;
var marks = 40;
console.log('This is Marks', marks);

let score = 35;
score = 50;
console.log('This is Score', score);

const pi = 3.14;
//pi = 4.14;       TypeError: Assignment to constant variable.
console.log("This is Pi", pi)