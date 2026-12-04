// Task 7: Payroll Processing----------------------------------------------------------------------------------


let totalExpense = 0;

let employees = [
    {name: "Asam", Salary: 50000, Active: true},
    {name: "Kamal", Salary: 58000, Active: false},
    {name: "Razak", Salary: 70000, Active: true},
    {name: "Sunder", Salary: 98000, Active: true},
    {name: "Irfan", Salary: 150000, Active: true}
]
for(let emp of employees){
    if (!emp.Active){
        continue; // skip inactive employees
    }
    totalExpense += emp.Salary;
    console.log(emp.name + "=>" + "Salary Processed");
}
console.log("Total Payroll Expense:" ,totalExpense);
