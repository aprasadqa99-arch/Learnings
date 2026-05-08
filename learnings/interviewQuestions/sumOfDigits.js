//input: 1234
//output: 10

let numbers = "1234".split("");
let sum = 0;

for (let num of numbers) {
    sum += Number(num);  // convert string → number
}

console.log(sum);