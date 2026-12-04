/* 
let user = "admin";

while (user === "admin") {
    console.log(user);
} 
*/

/*
let user = "admin";
let count = 1;

while (count <= 3) {
    console.log(user);
    count++;
}
 */

// Task 1: Login Attempt Validation-----------------------------------------------------------

let correctPassword = "1234";
let attempts = 0;
let userInput;

// method 1<<<<<<<<<<<<<<

/* 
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

/* 
while(attempts < 3){
    userInput = prompt("Enter your password");
    

    if(userInput === correctPassword){
        console.log("Login Sucessfull");
        break;
    }else{
        attempts++; 
        console.log("Wrong password");//if i type attempt++ up to this it will show login succsfull 0 attemt used and increse attemt when password wrong
    }
}
if(attempts === 3){
    console.log("Account locked");
}
console.log("Attempt used :",attempts);
 */


// Task 2: ATM Cash Withdrawal-----------------------------------------------------------------------------------------

let balance = 50000;
let choice;
/* 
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
 */

// Task 3: Employee ID Card Generator--------------------------------------------------------------------

/* 
for(let i = 1; i <=100; i++){
    let id = "EMP" + String(i).padStart(3, "0");
    console.log(id);
} 
*/

// Task 4: Multiplex Seat Booking----------------------------------------------------------------------------------

// method1-----<<<<<<<<<

/*
let seats = new Array(50).fill(false);// all seats available

seats[0] = true;// Example: booking some seats (Seat 1 booked)
seats[8] = true;// Example: booking some seats (Seat 9 booked)
seats[35] = true;// Example: booking some seats (Seat 36 booked)
seats[48] = true;// Example: booking some seats (Seat 49 booked)

// Display seats using FOR loop
for (let i = 0; i < 50; i++){
    if (seats[i] === true){
        console.log(`Seat ${i + 1}: Booked  🔴`);//console.log("Seat " + (i + 1) + ": Booked");
    }else{
        console.log(`Seat ${i + 1}: Available 🟢`);
    }
} 
*/

// method 2-----<<<<<<<<<

/* 
let seats = new Array(50).fill(false);

let seatNumber = Number(prompt("Enter seat number (1-50): "));

let index = seatNumber - 1;// convert seat number to index

// validation
if (seatNumber < 1 || seatNumber > 50) {
    console.log("Invalid seat number");
}
else if (seats[index] === true) {
    console.log("Seat already booked 🔴");
}
else {
    seats[index] = true;
    console.log(`Seat ${seatNumber} booked successfully 🟢`);
}

// display all seats
for (let i = 0; i < 50; i++) {
    if (seats[i]) {
        console.log(`Seat ${i + 1}: Booked 🔴`);
    } else {
        console.log(`Seat ${i + 1}: Available 🟢`);
    }
}
 */

// Task 5: School Marks Entry----------------------------------------------------------------------

/* 
let total = 0;
let passCount = 0;

for(let i = 1; i <= 10; i++){
    let userMarks = Number(prompt("Enter mark for Student" + i + ":"));
    total = total + userMarks;

    if(userMarks >= 40){
        passCount++;
    }
}
let average = total /10;

console.log("----- Result -----");
console.log("Total Marks: " + total);
console.log("Average Marks: " + average);
console.log("Pass Count: " + passCount); 
*/

// Task 6: Hospital Token System----------------------------------------------------------------------------

/* 
for (let token = 1; token <= 100; token++){
    console.log("Patient Token:"+ token);
} 
*/

// Task 7: Payroll Processing----------------------------------------------------------------------------------

/* 
let totalExpense = 0;

let employees = [
    {name: "Asam", Salary: 50000, Active: true},
    {name: "Kamal", Salary: 58000, Active: false},
    {name: "Razak", Salary: 70000, Active: true},
    {name: "Sunder", Salary: 98000, Active: true},
    {name: "Irfan", Salary: 150000, Active: true}
]
for(let emp of employees){
    if (!emp.Active){
        continue; // skip inactive employees
    }
    totalExpense += emp.Salary;
    console.log(emp.name + "=>" + "Salary Processed");
}
console.log("Total Payroll Expense:" ,totalExpense);
 */

// Task 8: Online Order Tracking---------------------------------------------------------------------
/* 
let status = "Order Accepted";//???????????????????????????????????

while (status !== "Delivered") {


    if (status === "Order Accepted") {
        status = "Packed";
    }
    else if (status === "Packed") {
        status = "Shipped";
    }
    else if (status === "Shipped") {
        status = "Out for Delivery";
    }
    else if (status === "Out for Delivery") {
        status = "Delivered";
    }
}

console.log("Current Status:", status); 

*/
// Task 9: File Upload Validation------------------------------------------------------------------

// method 1 <===================================
/* 
let fileSizes = [1, 7, 8, 2, 6];

for(let i = 0; i < fileSizes.length; i++){

    if(fileSizes[i] > 5){
        console.log("File Rejected");
    }else{
        console.log("File Accepted");
    }

}
 */
// method 2 <===================================
/* 
let files = [
    {name: "photo.jpg", size: 2},
    {name: "report.pdf", size: 4},
    {name: "video.mp4", size: 8},
    {name: "resume.docx", size: 1}
];

for(let i = 0; i < files.length; i++){

    if(files[i].size > 5){
        console.log(files[i].name + " Rejected");
    }else{
        console.log(files[i].name + " Accepted");
    }

}
 */

// Task 10: Warehouse Stock Audit---------------------------------------------------------------------------------------

// method 1<====================================
/* 
let products = ["Rice", "Sugar", "Milk", "Tea"];
let stock = [100, 20, 5, 50];

let total = 0;

for(let i = 0; i < products.length; i++) {

    console.log(products[i] + " : " + stock[i]);

    if(stock[i] < 10) {
        console.log("Low Stock: " + products[i]);
    }

    total += stock[i];
}

console.log("Total Quantity: " + total);
 */

// method 2<====================================

/* 
let n = Number(prompt("Enter number of products:"));

let products = [];
let stock = [];
let total = 0;

for (let i = 0; i < n; i++) {
    let name = prompt("Enter product name:");
    let qty = Number(prompt("Enter quantity:"));

    products.push(name);
    stock.push(qty);
}

console.log("=== STOCK REPORT ===");

for (let i = 0; i < n; i++) {
    console.log(products[i] + " : " + stock[i]);

    if (stock[i] < 10) {
        console.log("Low Stock: " + products[i]);
    }

    total += stock[i];
}

console.log("Total Quantity = " + total);
 */

// Task 11: Monthly Loan EMI Reminder--------------------------------------------------

// method 1<==============================

/* 
let emiAmount = 5000; // you can change this value

for (let month = 1; month <= 12; month++) {
    console.log(`Month ${month}: EMI Reminder - Pay Rs.${emiAmount}`);
}

 */

// method 2 <===============================

/* 
let emiAmount = Number(prompt("Enter EMI amount:"));
let months = Number(prompt("Enter loan duration in months:"));

for (let month = 1; month <= months; month++) {
    console.log(`Month ${month}: EMI Reminder - Pay Rs.${emiAmount}`);
}
 */

// Task 12: Object Property Inspection----------------------------------------------------

// method 1 <=================================

/* 
let employee = {
    id: 101,
    name: "Risni",
    department: "IT",
    salary: 50000
};

for(let key in employee){
    console.log("Key:", key);
    console.log("Value:", employee[key]);
    console.log(key + " : " + employee[key]);
} 
*/

// method 2 <=================================

/* 
let employee = {
    id: prompt("Enter Employee ID:"),
    name: prompt("Enter Employee Name:"),
    department: prompt("Enter Department:"),
    salary: prompt("Enter Salary:")
};

for(let key in employee){
    console.log(key + " : " + employee[key]);
}
 */

// Task 13: Dynamic Form Validation-----------------------------------------------------

/* 
let fields = ["Name", "Email", "Password"];
let missingCount = 0;

for(let i = 0; i < fields.length; i++) {
    let input = prompt("Enter " + fields[i]);

    if(input.trim() === "") {
        console.log(fields[i] + " is missing");
        missingCount++;
    }
}

if(missingCount === 0){
    console.log("Form Submitted Successfully");
}else{
    console.log("Missing Fields: " + missingCount);
} 
*/

// Task 14: Restaurant Table Management------------------------------------------------------

// method 1 <=================================
/* 
let tables = [
    true, false, true, false, false,
    true, true, false, true, false
];

let freeCount = 0;

for(let i = 0; i < tables.length; i++) {

    if(tables[i] === true) {
        console.log(`Table ${i + 1}: Occupied`);
    } else {
        console.log(`Table ${i + 1}: Available`);
        freeCount++;
    }

}

console.log("Free Tables:", freeCount);
console.log(tables); 
*/

// method 2 <=================================

/* 

let totalTables = 10;
let tables = new Array(totalTables).fill(false); // all available initially

while (true) {

    let input = prompt("Enter table number (1-10) or type exit:");

    if (input.toLowerCase() === "exit") {
        break;
    }

    let tableNo = Number(input);

    // validation
    if (tableNo < 1 || tableNo > totalTables) {
        console.log("Invalid table number");
        continue;
    }

    let index = tableNo - 1;

    // check status
    if (tables[index] === true) {
        console.log(`Table ${tableNo} is already occupied ❌`);
    } 
    else {
        tables[index] = true;
        console.log(`Table ${tableNo} is now occupied ✅`);
    }
}

console.log("Final Table Status:");
for (let i = 0; i < totalTables; i++) {
    console.log(`Table ${i + 1}: ${tables[i] ? "Occupied" : "Available"}`);
} 
*/

// Task 15: Server Health Monitoring-----------------------------------------------------------
/* 
let serverStatus = "ONLINE";

while (serverStatus !== "OFFLINE") {
    console.log("Checking server status...");

    // simulate status change (example logic)
    let random = Math.random();

    if (random > 0.8) {
        serverStatus = "OFFLINE";
        console.log("Server is OFFLINE ❌");
    } else {
        serverStatus = "ONLINE";
        console.log("Server is still running ✅");
    }
} 
*/

// Task 16: E-Commerce Discount Calculator----------------------------------------------------------
/* 
let n = Number(prompt("How many products?"));
let grandTotal = 0;

for (let i = 1; i <= n; i++) {
    let price = Number(prompt(`Enter price of product ${i}:`));
    let qty = Number(prompt(`Enter quantity of product ${i}:`));

    let subtotal = price * qty;
    let discount = 0;

    // discount rule
    if (subtotal > 3000) {
        discount = subtotal * 0.1; // 10% discount
    }

    let finalAmount = subtotal - discount;

    console.log(`Product ${i} Final Amount:`, finalAmount);

    grandTotal += finalAmount;
}

console.log("Grand Total:", grandTotal);
 */

// Task 17: Exam Result Processing------------------------------------------------------------------------
/* 
let marks = [45, 78, 32, 90, 55];

let i = 0;

let passCount = 0;
let failCount = 0;

let highest = marks[0];
let lowest = marks[0];

while (i < marks.length) {
    let mark = marks[i];

    if (mark >= 40) passCount++;
    else failCount++;

    if (mark > highest) highest = mark;
    if (mark < lowest) lowest = mark;

    i++;
}

console.log(passCount, failCount, highest, lowest); 
*/

// Task 18: Bus Reservation System----------------------------------------------------
/* 
let seats = new Array(40).fill(false);
let bookedCount = 0;

while (bookedCount < 40) {

    let input = prompt(
        "Enter seat number (1-40)\nOr type EXIT to stop:"
    );

    if (input === null || input.toUpperCase() === "EXIT") {
        console.log("Booking stopped by user.");
        break;
    }

    let seatNumber = Number(input);
    let index = seatNumber - 1;

    // validation
    if (seatNumber < 1 || seatNumber > 40 || isNaN(seatNumber)) {
        console.log("Invalid seat number ❌");
        continue;
    }

    // already booked check
    if (seats[index]) {
        console.log(`Seat ${seatNumber} already booked 🔴`);
    } else {
        seats[index] = true;
        bookedCount++;
        console.log(`Seat ${seatNumber} booked successfully ✅`);
    }

    console.log(`Remaining seats: ${40 - bookedCount}`);
}

// final output
if (bookedCount === 40) {
    console.log("Bus fully booked 🚌");
}

 */