
function calculateAverage(mark1, mark2, mark3) { // Moonu subject marks receive panrom
    let total = mark1 + mark2 + mark3; // Moonu marks-aiyum add panrom
    let average = total / 3; // Total marks-ai 3-aala divide panrom
    return average; // Average answer-ai return panrom
}

let result = calculateAverage(80, 70, 90); // Function-kku moonu marks anuppurom

console.log("Student Average: " + result); // Average-ai display panrom
