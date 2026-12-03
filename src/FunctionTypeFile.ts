// let add : (
//     a:number,
//     b:number
// // ) => number

// function greet(username:string)
// {
//     console.log("Hello",username);
    
// }
// greet("Abhirat")

// function add(a: number, b:number){
//     console.log(a+b);
    
// }
// add(170,20)

// function mutliply(
//     a:number,
//     b:number
// ): number {
//     return a*b;
// } 
// console.log(mutliply(10,20));


// let subtract : (
//     x:number,
//     y:number
// ) => number

// subtract = (a,b)=>
// {
//     return a-b
// }
// console.log(subtract(20,6));


function processData(
    callback:(
        value:number
) => void
){
    callback(100222)
}
processData((num)=>{
    console.log(num);
    
})