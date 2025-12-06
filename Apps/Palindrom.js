function isPalindrome(str) {
    var left=0;
    var right=str.length-1;
    while(left<right){
        if(str.charAt(left) === str.charAt(right)){
            left++;
            right--;
        }
        else{
            return false;
        }
    }
    return true;
}

console.log(isPalindrome("madam"))