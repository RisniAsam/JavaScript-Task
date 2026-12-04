
const addTwoNumbers = (num1, num2) => { // Rendu numbers receive panrom
    return num1 + num2; // Rendu numbers-ai add panni return panrom
};

const checkEvenOrOdd = (number) => { // Oru number receive panrom
    if (number % 2 === 0) { // Remainder 0-ah nu check panrom
        return "Even"; // Even na return panrom
    }
    else {
        return "Odd"; // Odd na return panrom
    }
};

const calculateRectangleArea = (length, width) => { // Length and width receive panrom
    return length * width; // Area calculate panni return panrom
};

const checkVotingEligibility = (age) => { // Person-oda age receive panrom
    if (age >= 18) { // Age 18 or above-ah nu check panrom
        return "Eligible to Vote"; // Eligible message return panrom
    }
    else {
        return "Not Eligible"; // Not eligible message return panrom
    }
};

const calculateStudentGrade = (mark) => { // Student-oda mark receive panrom
    if (mark >= 75 && mark <= 100) { // 75 to 100 range check panrom
        return "A"; // A grade return panrom
    }
    else if (mark >= 65 && mark <= 74) { // 65 to 74 range check panrom
        return "B"; // B grade return panrom
    }
    else if (mark >= 55 && mark <= 64) { // 55 to 64 range check panrom
        return "C"; // C grade return panrom
    }
    else if (mark >= 35 && mark <= 54) { // 35 to 54 range check panrom
        return "S"; // S grade return panrom
    }
    else if (mark >= 0 && mark < 35) { // 0 to 34 range check panrom
        return "F"; // F grade return panrom
    }
    else {
        return "Invalid Mark"; // Valid range illaina invalid return panrom
    }
};

// Function calls
console.log("Addition: " + addTwoNumbers(10, 20));
console.log("Even or Odd: " + checkEvenOrOdd(7));
console.log("Rectangle Area: " + calculateRectangleArea(10, 5));
console.log("Voting: " + checkVotingEligibility(20));
console.log("Student Grade: " + calculateStudentGrade(80));
