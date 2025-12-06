function getLargestNumber(){
    var arr = [3, 7, 2, 9, 5];
    var temp;
    for (var i=0;i<arr.length-1;i++){
        for(var j=i;j<arr.length-1;j++){
            if(arr[i]<arr[j]){
              temp = arr[j];
            }
        }
    }
    return temp;
}

console.log(getLargestNumber());