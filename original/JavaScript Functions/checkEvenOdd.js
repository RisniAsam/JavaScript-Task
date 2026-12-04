
function checkEvenOdd(number) { // Oru number receive panna function create panrom
    if (number % 2 === 0) { // 2-aala divide pannumbodhu remainder 0-ah nu check panrom
        console.log(number + " is Even"); // Remainder 0 na Even nu display panrom
    } else {
        console.log(number + " is Odd"); // Illaina Odd nu display panrom
    }
}

checkEvenOdd(10); // Function-ai call panni 10 anuppurom
checkEvenOdd(7); // Function-ai call panni 7 anuppurom
