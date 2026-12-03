// 01/12/2026
// let statuscode = "Success";

// enum Direction {
//     up="East",
//     down="West",
//     left="North",
//     right="South"
// }

// console.log(Direction.down);

// enum StatusCode{
//     Success = 200,
//     NotFound = 404,
//     ServerError = 500
// }
// // console.log(StatusCode.NotFound);

// Enum By Function

enum PaymentStatus
{
    pending="PENDING",
    success="SUCESS",
    failed="FAILED"
}

function checkPayment(status:PaymentStatus){
    console.log(status);
}
checkPayment(PaymentStatus.failed);