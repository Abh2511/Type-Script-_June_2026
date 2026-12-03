// 01/12/2026
// let number:number[] = [1,2,3,4];

// let double = number.map(num => num*21);

// console.log(double);
// console.log(number);

// let  number:number[] = [10,20,30,40,50];

// let result = number.filter(num => num>20);

// console.log(result);

// let user : string[] = ["Mohit","Rohit","Aman"]
// let filterUser = user.filter(user => user.startsWith("A"));
//  console.log(filterUser);
 

 let prices = [100,200,300];

 let total = prices.reduce(
    (sum,prices) => sum + prices,
    0
 );
 console.log(total);