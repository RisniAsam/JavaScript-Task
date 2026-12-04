let category = "Clothing";
let purchuseAmount = 3000;
let discount = 0;

switch (category) {
    case "Grocery":
        // ₹2000 or more irundha 5% discount
        if (purchuseAmount >= 2000) {
            discount = purchuseAmount * 0.05;
        }
        break;

    case "Electronics":
        // ₹2000 or more irundha 10% discount
        if (purchuseAmount >= 2000) {
            discount = purchuseAmount * 0.10;
        }
        break;

    case "Clothing":
        // ₹2000 or more irundha 15% discount
        if (purchuseAmount >= 2000) {
            discount = purchuseAmount * 0.15;
        }
        break;

    default:
        console.log("Invalid category");
}

// Valid category-na final bill calculate pannugirom
if (category === "Grocery" || category === "Electronics" || category === "Clothing") {

    let finalBill = purchuseAmount - discount;

    console.log("Category:", category);
    console.log("Purchase amount:", purchuseAmount);
    console.log("Discount:", discount);
    console.log("Final bill amount:", finalBill);
}