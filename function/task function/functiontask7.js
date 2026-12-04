function calculateSalary(workingDays, dailySalary){
    let totalSalary = workingDays*dailySalary;
    return totalSalary;
}
let finalAmount = calculateSalary(7, 5000);
console.log(finalAmount);