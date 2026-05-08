
let car = {

    brand : "Toyota",
    model: 'Camry',
    year: 2020,
}

console.log(car);

console.log(car.brand);
console.log(car.model);
console.log(car.year);

for (let key in car){

    //console.log("This is the value", key);
    // console.log("This is the value", car[key]);
    console.log(key + ": " +  car[key]);
}

for(let value of Object.values(car)){
    console.log("This is the value", value);
}

for (let [key, value] of Object.entries(car)){

    console.log(key + ": " + value);
}
