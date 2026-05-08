
let myarr = [1, 2, 3, 4, 5, 1, 2, 3];
let unique = [];    
let duplicates = [];

for( let num of myarr){
    if(!unique.includes(num)){
    unique.push(num);
    } else{
        duplicates.push(num);
    }
}

console.log("Unique elements: ", unique);
console.log("Duplicate elements: ", duplicates);