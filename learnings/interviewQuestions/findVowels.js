let text = "automation";

let text_vowels="";

for(let char of text){
    if("aeiou".includes(char)){
        text_vowels += char;
    }
}

console.log(text_vowels)