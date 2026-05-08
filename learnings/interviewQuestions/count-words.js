// The following code counts the occurrences of each word in the given string "TCS TCS TCS CTS" and prints the results.
let str = "TCS TCS TCS CTS".split(" ");
// We start by splitting the string into an array of words using the `split` method with a space as the delimiter.
console.log(str)
// We then use a loop to iterate through each word in the array and count how many times it appears.
    for(let i=0; i<str.length;i++){
// For each word in the array, we initialize a count variable to keep track of how many times that word appears.
        let count=0;
// We then use a nested loop to compare the current word (str[i]) with every other word in the array (str[j]).
        for(let j=0; j<str.length; j++){
// If we find a match, we increment the count variable.
            if(str[i]===str[j]){
// If the words match, we increment the count for that word.
                count++;
            }
        }
// After counting the occurrences of the current word, we want to ensure that we only print the count for 
// the first occurrence of that word.
        let first=true;
// We use another loop to check if the current word has appeared before in the array.
        for (let k =0; k<i; k++){
// If we find that the current word has appeared before, we set the 'first' variable to false and break out of the loop.
            if(str[i]===str[k]){
// If the current word has already been counted, we set 'first' to false and break out of the loop to avoid counting it again.
                first=false;
// We break out of the loop since we only want to count the first occurrence of each word.
                    break;
            }
        }
// If 'first' is true, it means this is the first time we are counting this word, so we print the word and its count.
        if(first){
// We log the word and the number of times it appears in the array.
        console.log(str[i], count);
            }
   }
