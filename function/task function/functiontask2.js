// method 1 ==================================================

function displayCompanyRules(){
    let rule1 = "Dont Smoke In Work Time";
    let rule2 = "Dont watch Phone In Work Time";
    let rule3 = "Dont Play In Work Time";
    let rule4 = "Dont Eat Phone In Work Time";
    let rule5 = "Dont Sing In Work Time";

    console.log("rule1:" + rule1 + "\n" + "Rule2:" + rule2 + "\n" + "Rule3:" + rule3 + "\n" + "Rule4:" + rule4 + "\n" + "Rule5:" + rule5);
}
displayCompanyRules();

// method 2  ==================================================

function displayCompanyRules1() {
    let rules = [
        "Do not smoke during work time",
        "Do not use phone during work time",
        "Do not play games during work time",
        "Do not eat during work time",
        "Do not sing during work time"
    ];

    for (let rule of rules) {
        console.log(rule);
    }
}

displayCompanyRules1();
