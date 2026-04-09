function done() {
    let price = Number(document.getElementById("purchaseamount").value);
   let usesCoupon = document.getElementById("coupon").checked;

    if (isNaN(price) || price <= 0) {
        document.getElementById("result").textContent = "Enter a valid purchase amount!";
        return;
    }

    let discount = 0;
    let discountAmount = 0;

    if (price > 100) {
        discount = 20;
    } else if (price > 50) {
        discount = 10;
    }

    if (discount > 0) {
        discountAmount = (price * discount) / 100;
    }

    if (usesCoupon) {
        discountAmount += 5;
    }

    let finalPrice = price - discountAmount;

    if (discountAmount === 0) {
        document.getElementById("result").textContent =
            `No discounts applied. Price: $${price}`;
    } else {
        document.getElementById("result").textContent =
            `Original: $${price} | Discount: $${discountAmount} | Final: $${finalPrice}`;
    }
}