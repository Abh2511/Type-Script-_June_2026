"use strict";
//02/12/2026
// ...
// function addNumber(...num:number[])
// {
//     console.log(num);
// }
// addNumber(10,20,30,40)
// function total(
//     name:string,
//     ...prices:number[]
// ):number{
//     return prices.reduce(
//         (sum,price)=> sum + price,
//         0
//     )
// }
// console.log(total("100",200,300));
//Spread Operator
// let num1 = [1,2,3];
// let num2 = [6,7,8];
// let num3 = [9,10,11]
// let result = [...num1, ...num2,...num3]
// console.log(result);
let user = {
    name: "Abhirat",
    age: 23
};
let updatedUser = {
    ...user,
    city: "Delhi",
    age: 24
};
console.log(updatedUser);
