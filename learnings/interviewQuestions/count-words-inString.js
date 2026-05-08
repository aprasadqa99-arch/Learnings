
let text = 'automation';
// We want to count the occurrences of each character in the string 'automation' and print the results.

for(let i=0; i<text.length; i++){
// For each character in the string, we initialize a count variable to keep track of how many times that character appears.
// We start a loop that iterates through each character in the string using the index 'i'.

    let count = 0; 
// We initialize a variable 'count' to 0 for each character we are counting. 
// This variable will be incremented each time we find a match for the current character in the string.    

    for(let j=0; j<text.length;j++){
// We then use a nested loop to compare the current character (text[i]) with every other character in the string (text[j]).
// The inner loop iterates through the string again using the index 'j' to compare each character 
// with the current character at index 'i'.       
        if(text[i]===text[j]){
// If we find a match, we increment the count variable.
// If the characters match, we increment the count for that character.
            count++;
        }
    }
// After counting the occurrences of the current character, we want to ensure that 
// we only print the count for the first occurrence of that character.
    let first = true;
// We use another loop to check if the current character has appeared before in the string.
    for(let k=0; k<i; k++){
// If we find that the current character has appeared before, we set the 'first' variable to false and break out of the loop.
        if(text[i]===text[k]){
// If the current character has already been counted, we set 'first' to false and break out of the loop to avoid counting it again.
            first = false;
// We break out of the loop since we only want to count the first occurrence of each character.
            break;
        }
    }
    if(first){
// If 'first' is true, it means this is the first time we are counting this character, so we print the character and its count.
        console.log(text[i], "appears", count, "times");
// We log the character and the number of times it appears in the string.
    }
}