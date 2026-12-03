// 02/12/2026
// function greet(username:string){
//     console.log("Welcome to The World",username);
    
// }
// greet("100")
//  How to Define Function Parameter Types
// function add(a:number,b:number):number{
//    // console.log(a+b);
//    return a+b;
    
// }
// let result = add(777324223323,28954620);
// console.log(result);

// function test():number{
//     return 10000;
// }
// let result = test();
// console.log(result);

//  Optional and default Parameters

// function greetUser(
//     age: number,
//     username ?: string
// ){
//     console.log(username);
// }

// greetUser();
// greetUser("Abhirat");

// function greetUser(
//     username : string = "Guest"
// ){
//     console.log(username);
    
// }
// greetUser("Abhirat")
// greetUser()

// Arrow Function

const prodNumber = (
    a:number,
    b:number
):number=>{
    return a*b;
}
//let result = addNumber(1023,2021);
console.log(prodNumber(10,10));

const square = (num:number): number => num*num;

console.log(square(4));
