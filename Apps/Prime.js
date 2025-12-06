function isPrimeNumber(input){
    if(input<2)
        return false;
    for(var i=2;i<=input/2;i++){
        if(input%i==0){
            return false;
        }
    }
    return true;
}

console.log(isPrimeNumber(1))