let text = "automation";
let unique = "";

for (let i = 0; i < text.length; i++) {
    let found = false;

    // Check if character already exists in 'unique'
    for (let j = 0; j < unique.length; j++) {
        if (text[i] === unique[j]) {
            found = true;
            break;
        }
    }

    if (!found) {
        unique += text[i];
    }
}

console.log(unique);