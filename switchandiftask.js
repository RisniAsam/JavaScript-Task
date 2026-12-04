// 1. Inventory Management System-----------------------------------------------------------------

let catagaries = "food";
let stock = 100;
let reorderLevel = 30;
let expiryDays = 0;
/* 
switch (catagaries) {

    case "electronics"://electronics catagary groupwith furniture catagary because they have same stock status
    case "furniture":
        if (stock <= 0) {
            console.log("Out of Stock");

        } else if (stock < reorderLevel) {
            console.log("low Stock");

        } else {
            console.log("In Stock");
        }
        break;

    case "food":
        if (stock <= 0) {
            console.log("Out of Stock");

        } else if (expiryDays <= 0) {
            console.log("Expired Stock");

        } else if (stock < reorderLevel && expiryDays <= 30) {
            console.log("low Stock & Near Expiry");

        } else if (stock < reorderLevel) {
            console.log("low Stock");

        } else if (stock >= reorderLevel && expiryDays <= 30) {
            console.log(" Stock Available & Near Expiry");

        } else {
            console.log("Stock Available");
        }
        break;

    default:
        console.log("Invalid catagary!");
}
 */

// 2. Student Management System--------------------------------------------------------------------------

let role = "Student";
let attendance = 45;
/* 
switch (role) {
    case "Admin":
        console.log("Welcome, Admin!");
        break;

    case "Teacher":
        console.log("Welcome, Teacher!");
        break;

    case "Student":
        console.log("Welcome, Student!");

        if (attendance >= 50) {
            console.log("student is allowed to attend the exam");
        }else{
            console.log("student is not allowed to attend the exam");
        }    
        break;

    default:
        console.log("invalid role");
}
 */

// 3. E-Commerce Order System-----------------------------------------------------------------------------------------------

// method 1 without finalamount<<<<<<<<<<<<<<<<<<

let paymentMethod = "exchange";
let purchaseAmount = 1000;
let discount;

/* 
switch (paymentMethod) {
    case "Cash":
        console.log("Pay Cash!");

        if (purchaseAmount >= 3000){
            discount = purchaseAmount * 0.1;
            console.log("Your Cash Payment Discount:",discount);
            
        }else{
            console.log("No Discount");
        }

        break;

    case "Card":
        console.log("Read Card!");

        if(purchaseAmount >= 3000){
            discount =  purchaseAmount * 0.2;
            console.log("Your Card Payment Discount:",discount);
        }else{
            console.log("No Discount");
        }
        break;

    case "Online":
        console.log("Pay In Online!");

        if(purchaseAmount >= 3000){
            discount = purchaseAmount * 0.1;
            console.log("Your Online Payment Discount:",discount);
        }else{
            console.log("No Discount");
        }
        break;

    default:
        console.log("Invalid Payment Method!");
} 
*/

// method 2  with finalamount <<<<<<<<<<
/* 
switch (paymentMethod) {

    case "Cash":
        if (purchaseAmount >= 10000) {
            discount = purchaseAmount * 0.05; // 5%
        } else {
            discount = 0;
        }
        break;

    case "Card":
        if (purchaseAmount >= 10000) {
            discount = purchaseAmount * 0.10; // 10%
        } else {
            discount = purchaseAmount * 0.05; // 5%
        }
        break;

    case "Online":
        if (purchaseAmount >= 10000) {
            discount = purchaseAmount * 0.15; // 15%
        } else {
            discount = purchaseAmount * 0.10; // 10%
        }
        break;

    default:
        console.log("Invalid Payment Method");
}

let finalAmount = purchaseAmount - discount;

console.log("Payment Method:", paymentMethod);
console.log("Purchase Amount:", purchaseAmount);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);

 */
// 4. Hospital Queue System-------------------------------------------------------------------------

let patientType = "Emergency";
let age = 70;

switch (patientType) {

    case "Emergency":
        if (age >= 60) {
            console.log("Highest Priority Treatment");
        } else {
            console.log("High Priority Treatment");
        }
        break;

    case "Regular":
        if (age >= 60) {
            console.log("Medium Priority Treatment");
        } else {
            console.log("Normal Queue");
        }
        break;

    default:
        console.log("Invalid Patient Type");
}

// 5. Banking System-------------------------------------------------------------------------------------------

