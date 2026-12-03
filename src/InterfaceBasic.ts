// 03/04/2026
interface Employee {
    readonly id:number,
    userName: string,
    salary?: number
}

let employee1:Employee = {
    id:123,
    userName:"Abhirat",
    salary:400000
}

let employee2:Employee = {
    id:334,
    userName:"Rohit",
    salary:100000
}
console.log(employee1.userName);
console.log(employee2.userName);

