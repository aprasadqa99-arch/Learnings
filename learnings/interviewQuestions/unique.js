let text = "automation";
let unique = "";

for (let char of text) {
    if (!unique.includes(char)) {
        unique += char;
    }
}

console.log(unique);

