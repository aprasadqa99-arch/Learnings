let nums= [1,2,3,4,5,6];

let k=2;

let result = nums.slice(k).concat(nums.slice(0,k));

console.log(result);

// In the above code, we have an array `nums` and a variable `k` that represents the number of positions to rotate the array to the left.
// We use the `slice` method to create two subarrays: one starting from index `k` to the end of the array, 
// and another from the beginning of the array to index `k`.
// We then concatenate these two subarrays using the `concat` method to get the rotated array.
// Finally, we log the result, which is the original array rotated to the left by `k` positions.        