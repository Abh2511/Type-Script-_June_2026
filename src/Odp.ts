//02/12/26
// parameter ?:type

// function greet(
//     name:string
// )
// {
//     console.log(name);  
// }
// greet("Abhirat_Bawane");

function welcome(
    country : string,
    age ?:number,
    username:string="Abhirat"
){
    console.log(`Hello How are You & the name is a ${username}`);
    console.log(`Hello Age is =  ${age}`);
    console.log(`Hello The Country is ${country}`);
    
}
welcome("India",23,"Bawane")