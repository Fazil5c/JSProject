function arrayOperation(arr){
    // Add value at end
    arr.push(6) //[1,2,3,4,5,6]

    // Remove value from the end //[1,2,3,4]
    arr.pop(); 

    // Add value in front
    arr.unshift(0) //[ 0, 1, 2, 3, 4, 5 ]

    // Remove value from front
    arr.shift(); //[ 2, 3, 4, 5 ]

    // verify if value present
    return arr.includes(1); //true

    // print index of the given value
    return arr.indexOf(5) //4

    // return values of given array index range, but it won't change value to existing array
    var newArr = arr.slice(1,4)
    return newArr; // [2,3,4]
    return arr; // [1,2,3,4,5]

    // With splice key word we can delete, add, replace array values

    // delete
    arr.splice(1,3)
    return arr; // [1,5] it removed values from index range of 1 to 3

    // add
    arr = [1,2,3,4,5]
    arr.splice(4,0,6,7,8)
    return arr; // [1, 2, 3, 4, 6, 7, 8, 5] // Added 6,7,8 between 4th index and 0 means it won't remove anything

    // replace
    arr = [1,2,3,4,5]
    arr.splice(3,2,7,8)
    return arr; //[ 1, 2, 3, 7, 8] // from index 3, 2 value changed to 7,8
}


console.log(arrayOperation([1,2,3,4,5]))