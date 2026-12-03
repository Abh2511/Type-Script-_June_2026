// 02/12/2026
// type Persons = {
//     username:string
// }
// type Empe = {
//     salary:number
// }

// type staff = Persons & Empe

// type User = {
//     username:string
// }
// type Admin = {
//     permission: string[]
// }
// type AdminUser = User & Admin

// let admin: AdminUser = {
//     username: "Abhirat",
//     permission: ["red","write"]
// }

// console.log(admin);

interface Person1
{
    username:string
}

interface Emp1 {
    salary:number
}
type Staffe = Person1 & Emp

let worker2 : Staffe = {
    username:"Abhirat",
    salary:45000
}
console.log(worker2);
