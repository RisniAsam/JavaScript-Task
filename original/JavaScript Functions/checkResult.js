
function checkResult(mark) { // Student-oda mark receive panna function create panrom

    if (mark >= 50) { // Mark 50 or 50-ku mela irukka nu check panrom
        return "Pass"; // Condition true na Pass return panrom
    } 
    else {
        return "Fail"; // Condition false na Fail return panrom
    }
}

let result = checkResult(45); // Function-kku 75 marks anuppurom

console.log("Student Result: " + result); // Student result-ai display panrom
