// 03/12/2026
// Type vs Interface in TypeScript

// type User = {
//     userName:string,
//     age:number
// }

// let user1:User = {
//     userName:"Mohit",
//     age:28
// }

// let user2:User = {
//     userName:"Sonam",
//     age:47
// }

// console.log(user1.userName);
// console.log(user2.userName);

// type ID= string | number


interface Product {
    title:string,
    price:number
}

let laptop: Product={
    title:"MacBook",
    price:120000
}
console.log(laptop.title);
