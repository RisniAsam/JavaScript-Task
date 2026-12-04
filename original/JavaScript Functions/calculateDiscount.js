
function calculateDiscount(price, discountPercentage) { // Price and discount percentage receive panrom

    let discountAmount = (price * discountPercentage) / 100; // Evvalavu discount nu calculate panrom

    let finalPrice = price - discountAmount; // Original price-la discount amount subtract panrom

    return finalPrice; // Final price-ai return panrom
}

let result = calculateDiscount(1000, 10); // Rs.1000 price and 10% discount anuppurom

console.log("Final Price: Rs. " + result); // Final price-ai display panrom
