function reverseString(){
    var str = "javascript"
    var tempStr=[];
    var chr = str.split("");
    for(var i=chr.length-1;i>=0;i--){
        tempStr.push(chr[i]);
    }
    return tempStr.join("");
}

console.log(reverseString());