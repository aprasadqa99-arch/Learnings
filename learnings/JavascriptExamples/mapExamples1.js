
let users = new Map();

users.set('name', 'John');
users.set('age', 25);
users.set('city', 'Hyderabad');

console.log(users)


for(let [key, value] of users){

    console.log("This is for loop", key, ":", value);
}


users.forEach((value, key) =>{
    console.log("This is forEach loop", key, ":", value);
});


console.log(users.get('name'));

console.log(users.has('age'));

console.log(users.size);

users.delete('city');

console.log(users);

users.clear();

console.log(users);