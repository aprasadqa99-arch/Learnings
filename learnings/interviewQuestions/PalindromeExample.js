
let text = "level";

let palindrome = "";

for(let char of text){

    palindrome = char + palindrome;
}

if(text === palindrome){
    console.log(text + " is a palindrome");
} else{
    console.log(text + " is not a palindrome");
}

let num = 121;
let palindrome1 = '';

let str = num.toString();

for (let i of str) {
    palindrome1 = i + palindrome1;
}

if (str === palindrome1) {
    console.log(num, "is palindrome");
} else {
    console.log(num, "is not palindrome");
}