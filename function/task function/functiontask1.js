// method 1====================================================

function showSchoolInfo(){

     let schoolName = "Zahira College Kalmunai";
     let address = "Kalmunai";
     let contact = "0773245896";

     console.log("schoolName:",schoolName);
     console.log("address:",address);
     console.log("contact:",contact);

}
showSchoolInfo();

// method2 with concatination in one console.log ====================================================


// \n use for line break
function showSchoolInfo1() {
    console.log(
        "School Name: Zahira College Kalmunai\n" +
        "Address: Kalmunai\n" +
        "Contact: 0773245896"
    );
}

showSchoolInfo1(); 


// method3 with Using template literal (modern JavaScript) ====================================================


function showSchoolInfo2() {
     console.log(`School Name: Zahira College Kalmunai 
Address: Kalmunai 
Contact: 0773245896`);
}

showSchoolInfo2(); 


// method3.1 with Using template literal (modern JavaScript) ====================================================


function showSchoolInfo3() {
    let schoolName = "Zahira College Kalmunai";
    let address = "Kalmunai";
    let contact = "0773245896";

     // Easy variable embedding using ${}
    console.log(`School Name: ${schoolName} 
Address: ${address} 
Contact: ${contact}`);
}

showSchoolInfo3(); 
