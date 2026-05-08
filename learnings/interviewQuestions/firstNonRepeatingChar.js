let text = "JavaScript"

for(let i=0; i< text.length; i++){
    let count=0;
    for(let j=0; j<text.length; j++){
        if (text[i]===text[j]){
            count++;
        }
    }
    if(count===1){
        console.log(text[i]);
        break;
    }
}
