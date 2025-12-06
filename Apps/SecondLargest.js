function secondLargest(arr) {
    var max = -Infinity;
    var secondMax = -Infinity;

    for (var i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            secondMax = max;   // previous max becomes second max
            max = arr[i];      // update max
        } else if (arr[i] > secondMax && arr[i] !== max) {
            secondMax = arr[i];
        }
    }

    return secondMax;
}

console.log(secondLargest([10, 20, 4, 45, 99])); // 45