function checkVotingEligibility(age) { // Person-oda age receive panrom

    if (age >= 18) { // Age 18 or above-ah nu check panrom
        return "Eligible to Vote"; // Eligible na indha message return panrom
    }
    else {
        return "Not Eligible"; // Eligible illaina indha message return panrom
    }
}

let result = checkVotingEligibility(20); // Function-ai call panrom

console.log("Voting Status: " + result); // Result display panrom