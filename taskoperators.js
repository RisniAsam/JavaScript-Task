let studentName = "Ahshan";
let age = 22;
let course = "Full Stack Development";

let courseFee = 50000;
let booksFee = 5000;
let hostelFee = 10000;

let discount = 5000;

let paidAmount = 30000;

let marks = 78;

let isPaid = false;
let hasScholarship = true;

let attendance = 85;

let bonusMarks = 5;

let loginCount = 0;

let teacher = null;

let project = {
    title: "POS System",
    frontend: {
        framework: "React"
    }
};


// Step 2 — Arithmetic Operators

// 1. Calculate total fee
let totalfee;
totalfee = courseFee + booksFee + hostelFee;
console.log("Total Fee:", totalfee);

// 2. Subtract discount
let totalfeeafterdiscount;
totalfeeafterdiscount = totalfee - discount;
console.log("total amount after Discounted Fee:",totalfeeafterdiscount);

// 3. Calculate remaining balance
let remainingBalance;
remainingBalance = totalfeeafterdiscount - paidAmount;
console.log("Remaining Balance:", remainingBalance);

// 4. Divide fee into 6 installments
let installmentAmount;
installmentAmount = remainingBalance / 6;
console.log("Installment Amount per month:", installmentAmount);

// 5. Find modulus of fee
let modulusFee;
modulusFee = remainingBalance % 6;
console.log("Modulus of Remaining Balance:", modulusFee);

// 6. Find square of bonus marks
let bonusMarksSquared;
bonusMarksSquared = bonusMarks ** 2;
console.log("Square of Bonus Mark:", bonusMarksSquared);


// Step 3 — Assignment Operators

let wallet = 10000;

/*
wallet += 5000; // wallet = wallet + 5000
console.log("Wallet after addition:", wallet);

wallet -= 2000; // wallet = wallet - 2000
console.log("Wallet after subtraction:", wallet);

wallet *= 2; // wallet = wallet * 2
console.log("Wallet after multiplication:", wallet);

wallet /= 4; // wallet = wallet / 4
console.log("Wallet after division:",wallet);

wallet %= 3; // wallet = wallet % 3
console.log("Wallet after modulus:",wallet);
*/

// Step 4 — Comparison Operators
/*
console.log(age == 22); // true
console.log(marks == 80); // false
console.log(marks == "78"); // true (type not checked)
console.log(marks === 78); // true (value and type checked)
console.log(marks === "78"); // false (value is same but type is different(int vs string))
console.log(age != 30); // true(if value false answer is true, if value is true answer is false)
console.log(marks != 78); // false
console.log(marks !== "78"); // true (value is same but type is different(int vs string))
console.log(age !== 22); // false (value and type are same but answer is opposite
console.log(marks > 50);  // true          
console.log(attendance > 80);// true   
console.log(remainingBalance > 10000);// true   
console.log(age < 20);// false
console.log(marks < 77);// false
console.log(remainingBalance < courseFee);// true
console.log(attendance >= 85);// true
console.log(marks >= 78);// true
console.log(age <= 22); // true
console.log(remainingBalance <= 20000);//false
*/

// Step 5 — Logical Operators
let examEligibility;
examEligibility= (marks >= 50 && attendance >= 80);//two conditions must be true to be eligible for exam
console.log("Exam Eligible:", examEligibility);

let scholarshipEligibility;
scholarshipEligibility = (marks >= 75 || hasScholarship);//either marks should be greater than or equal to 75 or student should have scholarship to be eligible for scholarship
console.log("Scholarship Eligible:", scholarshipEligibility);

let reversePaymentStatus;
reversePaymentStatus = !isPaid;//changes true → false or false → true
console.log("Reverse Payment Status:", reversePaymentStatus);

// Step 6 — Increment & Decrement Operators

loginCount++; // loginCount = loginCount + 1
console.log("Login Count after Increment:", loginCount);

loginCount--; // loginCount = loginCount - 1
console.log("Login Count after Decrement:", loginCount);

// Step 7 — String Operator

let studentInfo; 
studentInfo = studentName + "-" + course;//concatenation of studentName and course with a hyphen in between
console.log("Student Info:", studentInfo);

// Step 8 — Ternary Operator
let result;
result = (marks >= 50) ? "Pass" : "Fail";//(condition ? true_value : false_value)condition is marks >= 50, if condition is true result will be "Pass" otherwise "Fail"
console.log("Result:", result);

let grade;
grade = (marks >= 90) ? "A" : (marks >= 75) ? "B" : (marks >= 50) ? "C" : "F";//nested ternary operator to assign grade based on marks
console.log("Grade:", grade);

// Step 9 — Type Operator
console.log(typeof studentName);//typeof operator is used to find the data type of a variable
console.log(typeof age);
console.log(typeof courseFee);
console.log(typeof isPaid);
console.log(typeof teacher);
console.log(typeof project);

// Step 10 — Nullish Coalescing Operator
let teacherName;
teacherName = teacher ?? "Default Teacher";//teacher is null, so teacherName will be assigned "Default Teacher"
console.log("Teacher:", teacherName);

let teacher1 = "Mr. John";
let teacherName1;
teacherName1 = teacher1 ?? "Default Teacher";
console.log("Teacher:", teacherName1);//teacher1 is not null, so teacherName1 will be assigned the value of teacher1 which is "Mr. John"

// Step 11 — Optional Chaining
console.log(project.frontend?.framework);//optional chaining is used to access nested properties of an object without causing an error if any property in the chain is null or undefined. In this case, project.frontend is not null, so it will return "React". If project.frontend were null or undefined, it would return undefined instead of throwing an error.
console.log(project.backend?.framework);//project.backend is undefined, so it will return undefined instead of throwing an error.

// Step 12 — Bitwise Operators
let a = 5;   // 0101 in binary(Bitwise operators work at the binary (bit) level, not normal decimal values.)
let b = 3;   // 0011 in binary

console.log("AND:",a & b); // Bitwise AND: 0101 & 0011 = 0001 (1 in decimal)
console.log("OR:",a | b); // Bitwise OR: 0101 | 0011 = 0111 (7 in decimal)
console.log("XOR:",a ^ b); // Bitwise XOR: 0101 ^ 0011 = 0110 (6 in decimal)
console.log("NOT:",~a);// Bitwise NOT: ~0101 = 1010 (-6 in decimal, because of two's complement)
console.log("Left Shift:",a << 1); // Left Shift: 0101 << 1 = 1010 (10 in decimal)
console.log("Right Shift:",a >> 1); // Right Shift: 0101 >> 1 = 0010 (2 in decimal)



