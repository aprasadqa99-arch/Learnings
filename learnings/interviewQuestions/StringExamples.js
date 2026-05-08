//captilazise the first letter of each word in a string:


let str = "automation is not completed";


let result = str.split(" ").map(word=> word.charAt(0). toUpperCase() + word.slice(1)).join(" ");

console.log(result);


// The code takes the string `str`, splits it into an array of words using `split(" ")`, 
// then uses `map()` to iterate over each word in the array. 
// For each word, it capitalizes the first letter using `charAt(0).toUpperCase()` 
// and concatenates it with the rest of the word using `slice(1)`. 
// Finally, it joins the array of words back into a single string with spaces in between using `join(" ")`.      

// split will split the string into an array of words
// charAt(0) gets the first character of the word, toUpperCase() converts it to uppercase, 
// and slice(1) gets the rest of the word starting from index 1.
// join(" ") concatenates the array of words back into a single string with spaces in between.
// The final result is a string with the first letter of each word capitalized.

