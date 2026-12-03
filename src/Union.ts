// let id: string | number;
// id=101;
// id="Abhiratid";
// console.log(id);

// function printId(
//     id:string | number
// ){
//     console.log(id);
// }
// printId(true);


function printData(
    data: string | number 
){
    //console.log(data.toUpperCase());
    if(typeof data === "string")
    {
        console.log(data.toUpperCase());
    } 
    else {
        console.log(data);
    }
}
// printData("Abhirat Bawane");
printData(34221);