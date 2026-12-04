
function calculateTotal(price1, price2, price3, price4, price5) { // 5 product prices receive panrom

    let total = price1 + price2 + price3 + price4 + price5; // 5 prices-aiyum add panrom

    return total; // Total price-ai return panrom
}

function calculateFinalAmount(total) { // Total price receive panrom

    if (total > 10000) { // Total Rs.10000-ku mela irukka nu check panrom

        let discount = (total * 10) / 100; // 10% discount calculate panrom

        let finalAmount = total - discount; // Total-la discount-ai subtract panrom

        return finalAmount; // Discount apply panna amount return panrom
    }
    else {
        return total; // Discount illaina original total-ai return panrom
    }
}

let totalPrice = calculateTotal(3000, 2500, 2000, 1500, 2000); // 5 product prices anuppurom

let finalAmount = calculateFinalAmount(totalPrice); // First function result-ai second function-kku anuppurom

console.log("Total Price: Rs. " + totalPrice); // Total price display panrom

console.log("Final Amount: Rs. " + finalAmount); // Final amount display panrom
