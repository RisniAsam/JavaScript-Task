let accountType = "Savings";
let balance = 5000;

switch (accountType) {
    case "Savings":
        // Savings account balance check pannugirom
        if (balance > 0) {
            console.log("Sufficient balance available");
        } else if (balance === 0) {
            console.log("Account balance is zero");
        } else {
            console.log("Negative balance detected");
        }
        break;

    case "Current":
        // Current account balance check pannugirom
        if (balance > 0) {
            console.log("Sufficient balance available");
        } else if (balance === 0) {
            console.log("Account balance is zero");
        } else {
            console.log("Negative balance detected");
        }
        break;

    default:
        console.log("Invalid account type");
}