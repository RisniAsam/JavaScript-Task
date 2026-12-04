
function calculateFactorial(number) { // Oru number receive panrom

    let factorial = 1; // Multiplication start panna 1 assign panrom

    for (let i = 1; i <= number; i++) { // 1-lendhu number varaikkum loop run panrom
        factorial = factorial * i; // Current factorial-ai i-oda multiply panrom
    }

    return factorial; // Final factorial answer-ai return panrom
}

let result = calculateFactorial(5); // 5 number function-kku anuppurom

console.log("Factorial: " + result); // Factorial answer display panrom
