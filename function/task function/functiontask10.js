function checkVotingEligibility(age){
    if(age < 18){
        return "You Are Not Eligible";
    }else{
        return "You Are Eligible";//intead of else--- return "Eligible"; directly use
    }
}
let check = checkVotingEligibility(10);
console.log(check);


// short verion==========================

function checkVotingEligibility1(age) {
    return age < 18 ? "Not Eligible" : "Eligible";
}

let result = checkVotingEligibility1(50);
console.log(result);