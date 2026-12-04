let paymentMethod = "Online";
let purchuseAmount = 1000;
let discount = 0; // Starting-la discount amount 0-ah set pannugirom

switch (paymentMethod) {
    case "Cash":
        // ₹5000 or more irundha 5% discount
        if (purchuseAmount >= 5000) {
            discount = purchuseAmount * 0.05; // Purchase amount-oda 5% discount calculate pannugirom
        }
        break;

    case "Card":
        // ₹5000 or more irundha 10% discount
        if (purchuseAmount >= 5000) {
            discount = purchuseAmount * 0.10; // Purchase amount-oda 10% discount calculate pannugirom
        }
        break;

    case "Online":
        // ₹5000 or more irundha 15% discount
        if (purchuseAmount >= 5000) {
            discount = purchuseAmount * 0.15; // Purchase amount-oda 15% discount calculate pannugirom
        }
        break;

    default:
        console.log("Invalid payment method");
}

// Discount subtract panni final amount calculate pannugirom
if (paymentMethod === "Cash" || paymentMethod === "Card" || paymentMethod === "Online") {
    console.log("Discount:", discount);
    console.log("Final amount:", purchuseAmount - discount);
}