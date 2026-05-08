
let numbers = [0,1,2,0,3,0];
let insertIndex = 0;

for(let num of numbers){

    if(num !=0){

        numbers[insertIndex] = num;
        insertIndex++;
    }
}

for( let i=insertIndex; i<numbers.length;i++){
    numbers[i]=0;
}

console.log(numbers);

// In the above code, we have an array of numbers that contains some zeros. 
// We want to move all the zeros to the end of the array while maintaining the order of the non-zero elements.
// We initialize a variable `insertIndex` to keep track of the position where the next non-zero element should be inserted.
// We use a loop to iterate through each number in the `numbers` array. 
// If the current number is not zero, we insert it at the `insertIndex` position and increment `insertIndex` by 1.
// After we have processed all the numbers, we use another loop to fill the remaining positions in the array with zeros starting from `insertIndex` to the end of the array.
// Finally, we log the modified array, which will have all the non-zero elements followed by all the zeros.
// The final output of the above code will be: [1, 2, 3, 0, 0, 0]
//  This code effectively moves all the zeros to the end of the array while keeping the order of the non-zero elements intact.