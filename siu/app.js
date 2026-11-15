function calculateTotal(price, taxRate){
    return price + price * taxRate;
}

let total = calculateTotal(100, 0.15);
console.log(total);

