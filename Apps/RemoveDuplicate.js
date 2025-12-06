function removeDuplicate(input){
    for(var i=0;i<input.length-1;i++){
        for(var j=i+1;j<input.length-1;j++){
            if(input[i] === input[j]){
                input.splice(j,1);
                j--;
            }
        }
    }
    return input;
}

console.log(removeDuplicate([1, 2, 2, 3, 4, 4, 5]));