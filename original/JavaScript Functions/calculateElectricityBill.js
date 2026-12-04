
function calculateBill(units) { // Electricity units receive panrom

    if (units <= 60) { // Units 60 or below-ah nu check panrom
        return units * 10; // Oru unit-ku Rs.10 calculate panrom
    }
    else if (units <= 120) { // Units 120 or below-ah nu check panrom
        return units * 15; // Oru unit-ku Rs.15 calculate panrom
    }
    else {
        return units * 20; // 120-ku mela irundha oru unit-ku Rs.20 calculate panrom
    }
}

let result = calculateBill(100); // 100 electricity units function-kku anuppurom

console.log("Electricity Bill: Rs. " + result); // Bill amount display panrom
