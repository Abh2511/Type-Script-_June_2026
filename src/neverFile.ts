//(30/11/2026)
// function throwError(message: string):never
// {
//     throw new Error(message);
// }
// throwError("404 Error")


// function infinityLoop(): never 
// {
//     while(true){
//         console.log("Running...");
//     }
// }
// infinityLoop()


// function greet(): void{
//     console.log("Hello");
// }

// const result = greet();
// console.log(result);

// function throwError(): never 
// {
//     throw new Error("Something went Fucking Wrong");
// }

// function greet():void
// {
//     console.log("Hello Abhirat");
// }

// function infiniteLoop(): never {
//     while (true) {
//         console.log("Running...");
//     }
// }

// function fail(): never 
// {
//     throw new Error("Failer");
// }

function handleError(message: string): never {
    throw new Error(message);
}

function login(user: string): void {
    if (user === "") {
        handleError("Username required");
    }

    console.log("Login successful");
}