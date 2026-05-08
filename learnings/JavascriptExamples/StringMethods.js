
let str = " Automation is not completed";

console.log(str.charAt(1));

console.log(str.indexOf("o"));

console.log(str.lastIndexOf("o"));

console.log(str.length);

console.log(str);

console.log(str.trim());

console.log(str.toUpperCase());

console.log(str.toLowerCase());

console.log(str.repeat(3));

let result = str.startsWith(" ");
let result1 = str.endsWith(" ");
let result2 = str.includes("u");
console.log(result);
console.log(result1);
console.log(result2);

if(result1){
    console.log("The text conatins spaces");
}else{
    console.log(str);
}

let phone ="123-4567-8910";

console.log(phone);

let result3 = phone.replaceAll("-", "");

console.log(result3);
