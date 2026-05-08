// Constructor is a special method in a class that is automatically called when an instance of the class is created.
// It is used to initialize the properties of the object and perform any setup tasks.
// In JavaScript, the constructor method is defined using the 'constructor' keyword within a class. 
// It can take parameters to initialize the object's properties.
class Person {

    constructor(){

        console.log("Constructor called");
    }

}
let personObj = new Person();

console.log("-----------------------------------------------------------------------------------------------------------------" );
// The constructor can also take parameters to initialize the properties of the object.
// In this example, we have a class 'Employee' with a constructor that takes 'name' and 'age' as parameters to 
// initialize the properties of the employee object.
// When we create an instance of the Employee class using 'new Employee("John Doe", 30)', 
// the constructor is called with the provided arguments, and the properties 'name' and 'age' are initialized accordingly.
//  The 'details' method can then be called to display the employee's details.
// Note: In JavaScript, if you do not define a constructor in a class, a default constructor is provided, which does nothing.
// If you define a constructor in a class, the default constructor is not provided, 
// and you must explicitly define it if you want to use it.
// constructor method and constructor function are different concepts in JavaScript.


class Employee {

    constructor(name, age){
        this.name = name;
        this.age = age;
        console.log("Employee Constructor called");
    }

    details(){

        console.log("Employee details", this.name, this.age);
    }

}
let employeeObj = new Employee("John Doe", 30);
employeeObj.details();
