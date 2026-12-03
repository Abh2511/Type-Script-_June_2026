// 03/12/2026
// type FunctionName = {
   //  (
//     paramete:type
    //  ):Return Type
// }

// type Mutliple = {
//     (
//         x:number,
//         y:number
//     ): number;
// }

// let mutliplyNumber : Multiple = (a,b)=>{
//     return a*b;
// }
// console.log(mutliplyNumber(10,5));


// interface Mutliple {
//     (
//         x:number,
//         y:number
//     ): number;
// }

// let mutliplyNumber : Mutliple = (a,b)=>{
//     return a*b;
// }
// console.log(mutliplyNumber(10,5));


interface LoginFunction{
    (
        email:string,
        password: any
    ): boolean;
}

let signin:LoginFunction =  
(email,password)=>{
    return true
}

console.log(signin("Abhirat@gmail.com",1234));
