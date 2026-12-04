
function convertTemperature(celsius) { // Celsius temperature receive panrom

    let fahrenheit = (celsius * 9 / 5) + 32; // Celsius-ai Fahrenheit-ah convert panrom

    return fahrenheit; // Fahrenheit answer-ai return panrom
}

let result = convertTemperature(25); // 25 Celsius function-kku anuppurom

console.log("Fahrenheit: " + result + "°F"); // Converted temperature display panrom
