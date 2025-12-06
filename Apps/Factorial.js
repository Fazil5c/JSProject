function factorial(input){
    var output=1;
    for(var i=1;i<=input;i++){
      output = output * i;
    }
    return output;
}

console.log(factorial(5));