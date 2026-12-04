// Question 1: Student Grade System------------------------------------------------


let marks = 20;

/*
if(marks >= 90){
    console.log("Grade: A+");
}else if(marks >= 80){
    console.log("Grade: A");
}else if(marks >= 70){
    console.log("Grade: B");
}else if(marks >= 60){
    console.log("Grade: C");
}else if(marks >= 50){
    console.log("Grade: D");
}else{
    console.log("Grade: Fail");
}

 */

// Question 2: Loan Approval System-------------------------------------------------

let age = 25;
let salary = 60000;
let experience = 1;
let cibilScore = 100;

// method 1: using if-else statements <<<<<<<<
/* 
if(age >= 21 && age <= 60 && salary >= 50000 && experience >= 2 && cibilScore >= 700){
    console.log("Loan approved successfully!");

}else{
    console.log("Loan approval failed!");
}

 */

// method 2 <<<<<<<

/* 

if(age >= 21 && age <= 60){
    console.log("Loan approval age criteria passed!");
}else if(salary >= 50000){
    console.log("Loan approval Salary criteria passed!");
}else if(experience >= 2){
    console.log("Loan approval Experience criteria passed!");
}else if(cibilScore >= 700){
    console.log("Loan approval CIBIL score criteria passed!");
}else{
    console.log("Loan approved Failed!");
} 

 */

// method 3: using nested if statements <<<<<<

/* 
if (age >= 21 && age <= 60) {

    if (salary >= 50000) {

        if (experience >= 2) {

            if (cibilScore >= 700) {
                console.log("Loan Approved");
            }
            else {
                console.log("CIBIL failed");
            }

        } else {
            console.log("Experience failed");
        }

    } else {
        console.log("Salary failed");
    }

} else {
    console.log("Age failed");
}


 */

// Question 3: E-Commerce Discount System----------------------------------------------------

let amount = 8000;
let customerType = "Premium";
let couponAvailable = true;

let discount = 0;
/* 
if (customerType === "Premium") {
    if (amount >= 10000) {
        discount = amount * 0.2;//20% discount for premium customers with amount >= 10000
    }
    else {
        discount = amount * 0.1;//10% discount for premium customers with amount < 10000
    }

}
else if (customerType === "Regular") {
    if (amount >= 10000) {
        discount = amount * 0.1;//10% discount for regular customers with amount >= 10000
    }
}
if (couponAvailable) {
    discount = discount + 500;//additional 500 discount if coupon is available

}
let finalAmount = amount - discount;
console.log("Final Amount:", finalAmount);

 */

// Question 4: Employee Bonus Calculation------------------------------------------------------------
let employeeName = "John";
let salary2 = 50000;
let yearsOfService = 4;
let rating = "others";

let bonus = 0;

/* 
if (yearsOfService >= 5) {
    // 5 or more years
    if (rating === "A") {
        bonus = salary2 * 0.30; // 30%
    } else if (rating === "B") {
        bonus = salary2 * 0.20; // 20%
    } else {
        bonus = salary2 * 0.10; // others 10%
    }

} else if (yearsOfService < 5) {
    // less than 5 years
    if (rating === "A") {
        bonus = salary2 * 0.15; // 15%
    } else {
        bonus = salary2 * 0.05; // others 5%
    }
}
let finalSalary = salary2 + bonus;

console.log("Employee Name:", employeeName);
console.log("Salary:", salary2);
console.log("Years of Service:", yearsOfService);
console.log("Rating:", rating);
console.log("Bonus:", bonus);
console.log("Final Salary:", finalSalary);

 */


// Question 5: Inventory Stock Status--------------------------------------------------------


let stock = 0;
let reorderLevel = 30;
let expirydays = 20;

if (stock <= 0) {

    console.log("Out of Stock");

} else if (stock < reorderLevel && expirydays <= 30) {

    console.log("Low Stock & Near Expiry");

} else if (stock < reorderLevel) {

    console.log("Low Stock");

} else if (stock >= reorderLevel && expirydays <= 30) {

    console.log("Stock Available & Near Expiry");

} else {
    console.log("Stock Available");
}
