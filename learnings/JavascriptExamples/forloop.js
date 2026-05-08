for(let i=0; i<10; i++){
    console.log('value of i is:',i);
}

let furits = ['banana', 'apple', 'orange', 'kiwi'];

for(let i=0; i<furits.length; i++){
    console.log('Furits are : ', furits[i]);
}

for(let i=10; i>0; i--){
    console.log('The value of i is:', i)
}

// Increasing loop → i++ with i <= max
// Decreasing loop → i-- with i >= min

let text = "automation";

for (char in text){

    console.log(text[char]);
}

let names = ['John', 'Jane', 'Doe', 'Smith'];

for (nam of names){
    console.log(nam);
}