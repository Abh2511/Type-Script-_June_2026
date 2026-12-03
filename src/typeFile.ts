// 01/12/2026

// type Username = string;
// type Age = number;

// let myname:Username = "Abhirat"
// console.log(myname);

// let userAge: Age = 27;
// console.log(userAge);


// let user : {
//     username:string,
//     age:number
// }

// type User = {
//     username:string,
//     age:number
// }

// let user1:User={
//     username:"Abhirat",
//     age:27
// }

// let user2:User={
//     username:"Abhirat Bawane",
//     age:27
// }

// let user3:User={
//     username:"Abhirat Kapoor",
//     age:27
// }
// console.log(user2);
// console.log(user1);
// console.log(user3);

type AddFunction = (
    a:number,
    b:number
) => number;


let add: AddFunction = (x,y)=>{
    return x+y;
}
console.log(add(10,5));

type ID = string | number
let userId:ID = 101;
//userId = "ABHIRAT101"
console.log(userId);


type Person = {
    username:string
}
type Emp = {
    salary:number
}

type Staff = Person & Emp

let worker:Staff = {
    username: "Mohit",
    salary:5000
}
console.log(worker);