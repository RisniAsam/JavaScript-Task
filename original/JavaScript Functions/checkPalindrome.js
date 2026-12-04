
function checkPalindrome(word) { // Oru word receive panrom

    let reversed = ""; // Reverse word store panna empty string create panrom

    for (let i = word.length - 1; i >= 0; i--) { // Last character-lendhu first character varaikkum loop run panrom
        reversed = reversed + word[i]; // Ovvoru character-aiyum reverse string-oda add panrom
    }

    if (word === reversed) { // Original and reverse strings same-ah nu check panrom
        return "Palindrome"; // Same na Palindrome return panrom
    }
    else {
        return "Not Palindrome"; // Same illaina Not Palindrome return panrom
    }
}

let result = checkPalindrome("madam"); // madam word-ai function-kku anuppurom

console.log("Result: " + result); // Result display panrom
