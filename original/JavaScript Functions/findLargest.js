
function findLargest(num1, num2, num3) { // Moonu numbers receive panna function create panrom

    if (num1 >= num2 && num1 >= num3) { // First number matha rendu numbers-ai vida perusa or equal-ah nu check panrom
        return num1; // First number-ai return panrom
    } 
    else if (num2 >= num1 && num2 >= num3) { // Second number matha rendu numbers-ai vida perusa or equal-ah nu check panrom
        return num2; // Second number-ai return panrom
    } 
    else {
        return num3; // Matha rendu numbers-ai vida third number perusa irukkum, adhai return panrom
    }
}

let result = findLargest(10, 25, 15); // Function-kku 10, 25, 15 anuppi answer vangrom

console.log("Largest Number: " + result); // Largest number-ai display panrom
