function mapOperations(){
  let user = new Map();
  user.set("name", "Fazil")
  user.set(1, "one")
  user.set(true, "yes")
  
    //Basic return structure of Map
    return user; // Map(3) { 'name' => 'Fazil', 1 => 'one', true => 'yes' }

    //To get value
    return user.get("name") //Fazil

    //Validate if key value present
    return user.has("name") //true

    // return size of map
    return user.size; //3

    // delete record from map
    user.delete("name")
    return user; // Map(2) { 1 => 'one', true => 'yes' }

    //Replace value
    user.set(1,"two")
    return user; //Map(3) { 'name' => 'Fazil', 1 => 'two', true => 'yes' }

    //Loop
    for (let [key,value] of user){
        console.log(key, value)
    }

    //Output:
    //name Fazil
    //1 one
    //true yes
}


console.log(mapOperations())