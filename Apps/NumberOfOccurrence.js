// Our input array
var arr = [1, 3, 4, 6, 1, 3, 4, 6, 6];

// Create an empty object to store counts
var frequency = {};

// Loop through each item in the array
for (var i = 0; i < arr.length; i++) {
    
    var currentValue = arr[i]; // get the current number
    
    // Check if the number already exists in frequency object
    if (frequency[currentValue] === undefined) {
        // If not found, set its count to 1
        frequency[currentValue] = 1;
    } else {
        // If already found, increase its count
        frequency[currentValue] = frequency[currentValue] + 1;
    }
}

// Print the result
console.log(frequency);