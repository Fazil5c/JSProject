function numberOfAcc(){
    var arr = [1,3,4,6,1,3,4,6,6]; 
    var count=1;
    for(let i=0; i<arr.length-1; i++)
    {
      if(arr[i] == -1) continue;  
      for (let j=i+1; j<arr.length; j++){
         if(arr[i]==arr[j]){
           count++;
           arr[j] = -1;
         }
      }
      console.log("Number of occ is" + arr[i] +" " + count)
      count = 1;
    }
}

console.log(numberOfAcc());