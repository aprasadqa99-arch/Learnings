
let text = "javascript";

let capitalFirstLetter = text.charAt(0).toUpperCase()+ text.slice(1);

console.log(capitalFirstLetter);


let sentence = "java script is a programming language".split(" ");


let capitalFirstLetterOfEachWord = sentence.map(word => word.charAt(0).toUpperCase()+ word.slice(1)).join(" ");

console.log(capitalFirstLetterOfEachWord);