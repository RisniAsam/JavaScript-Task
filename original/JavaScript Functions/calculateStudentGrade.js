
function calculateGrade(mark) { // Student-oda mark receive panrom

    if (mark >= 75 && mark <= 100) { // Mark 75 to 100 range-la irukka nu check panrom
        return "A"; // Condition true na A grade return panrom
    }
    else if (mark >= 65 && mark <= 74) { // Mark 65 to 74 range-la irukka nu check panrom
        return "B"; // Condition true na B grade return panrom
    }
    else if (mark >= 55 && mark <= 64) { // Mark 55 to 64 range-la irukka nu check panrom
        return "C"; // Condition true na C grade return panrom
    }
    else if (mark >= 35 && mark <= 54) { // Mark 35 to 54 range-la irukka nu check panrom
        return "S"; // Condition true na S grade return panrom
    }
    else if (mark < 35) { // Mark 35-ku keela irukka nu check panrom
        return "F"; // Condition true na F grade return panrom
    }
    else {
        return "Invalid Mark"; // 100-ku mela irundha invalid nu return panrom
    }
}

let result = calculateGrade(80); // Student-oda 80 marks function-kku anuppurom

console.log("Student Grade: " + result); // Grade-ai display panrom
