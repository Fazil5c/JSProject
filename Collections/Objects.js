function objOperations(){
    let user = {
        name: "Fazil",
        role: "Automation",
        exp: 10
    }

    //Basic return structure of obj
    return user; // { name: 'Fazil', role: 'Automation', exp: 10 }

    // return with value using key
    return user.name; // Fazil

    // return with value using key [One more way]
    return user["name"]; // Fazil

    // Add new key, value
    user.location = "Bangalore" 
    return user; //{ name: 'Fazil', role: 'Automation', exp: 10, location: 'Bangalore' }

    // Replace existing value
    user.exp =11;
    return user; //{ name: 'Fazil', role: 'Automation', exp: 11 }

    //Loop
    for (let key in user){
        console.log(key, user[key]) 
    }
    //Output:
    //name Fazil
    //role Automation
    //exp 10
}


console.log(objOperations())