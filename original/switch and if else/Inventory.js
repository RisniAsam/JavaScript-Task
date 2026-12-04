let category = "Furniture";
let stock = 10;
let expiryDays = 5;

// Category value-ah check panna switch start aaguthu
switch (category) {
    case "Electronics":    //Category Electronics-ah irundha indha case execute aagum
        if (stock === 0) {
            console.log("Electronics is out of stock");
        } else {
            console.log("Electronics is available");
        }
        break;

    case "Food":           // Category Food-ah irundha indha case execute aagum
        if (stock === 0) {
            console.log("Food is out of stock");
        } else if (expiryDays <= 0) {
            console.log("Food is expired");
        } else if (expiryDays <= 3) {
            console.log("Food is expiring soon");
        } else {
            console.log("Food is fresh");
        }
        break;

    case "Furniture":     // Category Furniture-ah irundha indha case execute aagum
        if (stock === 0) {
            console.log("Furniture is out of stock");
        } else {
            console.log("Furniture is available");
        }
        break;

    default:
        console.log("Invalid category");
}



