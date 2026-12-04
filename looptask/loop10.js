// Task 10: Warehouse Stock Audit---------------------------------------------------------------------------------------

// method 1<====================================

let products = ["Rice", "Sugar", "Milk", "Tea"];
let stock = [100, 20, 5, 50];

let total = 0;

for(let i = 0; i < products.length; i++) {

    console.log(products[i] + " : " + stock[i]);

    if(stock[i] < 10) {
        console.log("Low Stock: " + products[i]);
    }

    total += stock[i];
}

console.log("Total Quantity: " + total);


// method 2<====================================

/* 
let n = Number(prompt("Enter number of products:"));

let products = [];
let stock = [];
let total = 0;

for (let i = 0; i < n; i++) {
    let name = prompt("Enter product name:");
    let qty = Number(prompt("Enter quantity:"));

    products.push(name);
    stock.push(qty);
}

console.log("=== STOCK REPORT ===");

for (let i = 0; i < n; i++) {
    console.log(products[i] + " : " + stock[i]);

    if (stock[i] < 10) {
        console.log("Low Stock: " + products[i]);
    }

    total += stock[i];
}

console.log("Total Quantity = " + total);
 */