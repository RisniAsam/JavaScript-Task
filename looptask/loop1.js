// Task 1: Login Attempt Validation-----------------------------------------------------------

// method 1<<<<<<<<<<<<<<

/*
let correctPassword = "1234";
let attempts = 0;
let userInput;

while (attempts < 3 && input !== correctPassword) {
    input = prompt("Enter password:");
    attempts++;

    if (input === correctPassword) {
        console.log("Login Successful");
        console.log("Attempts used: " + attempts);
        break;
    }
}

if (input !== correctPassword && attempts === 3) {
    console.log("Account Locked");
    console.log("Attempts used: " + attempts);
} 
 */

// method 2<<<<<<<<<<<<<<

let correctPassword = "1234";
let attempts = 0;
let userInput;

while(attempts < 3){
    userInput = prompt("Enter your password");
    

    if(userInput === correctPassword){
        console.log("Login Sucessfull");
        break;
    }else{
        attempts++; 
        console.log("Wrong password");//if i type attempt++ up to this it will show login succsfull 0 attemt used and increse attemt when password wrong
        console.log("Attempt used :",attempts);
        
    }
}
if(attempts === 3){
    console.log("Account locked");
}

