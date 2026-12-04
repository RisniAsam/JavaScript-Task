function calculateTotalMarks(math, tamil, english, history, science){
    let total = math + tamil + english + history + science;
    return total;
}
let cTotal = calculateTotalMarks(80, 45, 75, 65, 46);
console.log(cTotal);