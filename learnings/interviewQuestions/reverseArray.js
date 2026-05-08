let numbers = [1, 2, 3, 4, 5];

let reversed = [];

for(i of numbers){

    reversed.unshift(i);
}

console.log(reversed);