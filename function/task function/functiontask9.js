function calculateDiscount(productPrice,  discountPercentage){
    let discountPrice = productPrice * (discountPercentage/100);
    let finalPrice = productPrice - discountPrice;
    return finalPrice;
}
let result = calculateDiscount(10000, 50);
console.log(result);