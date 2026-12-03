// // 03/12/2026
// Interface With Function
// interface MultiplyFun {
//     (
//         x: number,
//         y: number
//     ): number;
// }

// let multiply: MultiplyFun = (a,b) =>{
//     return a*b
// }
// console.log(multiply(5,4));

// interface Greeting {
//     (
//         userName:string
//     ):string
// }
// let greetUser:Greeting = 
// (userName)=>{
//     return `Hello ${userName}`;
// };
// console.log(greetUser("Abhirat"));

interface Calculator {
    (
        a:number,
        b:number
    ):number
}

let add:Calculator = (x,y)=> x+y;
let sub:Calculator = (x,y)=> x-y;
let mul:Calculator = (x,y)=> x*y;

console.log(add(20,20));
console.log(sub(20,20));
console.log(mul(20,20));
