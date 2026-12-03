// // 03/12/2026

// function add(
//     a:Number,
//     b:number
// ): number;

// function add(
//     a:string,
//     b:string
// ) :string;

// 

// function add(
//     a:any,
//     b:any
// ){
//     return a+b;
// }
// console.log(add(10,20));
// console.log(add("Hello","Abhirat"));



// function show(
//     value: string
// ): void
// function show(
//     value: number
// ): void

// function show(
//     value:any
// ){
//     console.log(value);
    
// }

// function search(
//     id:number
// ):string
// function search(
//     userName: string
// ): string

function search(
    value:any

):string{
    if(typeof value === "number")
    {
         return `Search by id : ${value}` 
    }
    else
    {
        return `Search by Name:${value}`
    }
}
console.log(search(101));
console.log(search("Abhirat Bawane"));
