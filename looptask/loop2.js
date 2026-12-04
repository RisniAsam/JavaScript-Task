// Task 2: ATM Cash Withdrawal-----------------------------------------------------------------------------------------

let balance = 50000;
let choice;

while(balance > 0){
    choice = prompt("Enter amount to withdraw or type 'exit'");

    if(choice === "exit"){
        console.log("User Exist");
        break;
    }

    let userAmount = Number(choice);
    
    if(userAmount > balance){
        console.log("Insufficient Balance");

    }else{
        balance -= userAmount;
        console.log("Withdrawal Successful");
        console.log("Remaining Balance:",balance);
    }
}
if (balance === 0){
    console.log("Your Account Now Empty");
}
