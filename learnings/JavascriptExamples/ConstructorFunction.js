// Constructor Function in JavaScript
// A constructor function is a special type of function that is used to create and initialize objects.
// It is typically defined with a capitalized name to distinguish it from regular functions.
// The 'this' keyword is used within the constructor function to refer to the instance being created.
// When a constructor function is called with the 'new' keyword, it creates a new object and sets 'this' to that object.

function Car(make, model, year, color){

    this.make = make;
    this.model = model;
    this.year = year;
    this.color = color;

    this.display = function(){

        console.log(`Car Details: ${this.model} ${this.make} ${this.year} ${this.color}`);  
    }
}


const myCar =  new Car("Toyota", "Camry", 2020, "Red");;
const myCar2 = new Car("Honda", "Civic", 2019, "Blue");

myCar.display();
myCar2.display();
console.log(myCar);
console.log(myCar2);
