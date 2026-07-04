// =======================================================
// 💳 VELNOXA CHECKOUT & CALCULATION LOGIC
// =======================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Cart ka data LocalStorage se nikalna
    let cart = JSON.parse(localStorage.getItem("velnoxa_cart")) || [];

    // Agar cart khali hai (user bina product add kiye aa gaya), toh wapas Home bhej do
    if (cart.length === 0) {
        alert("⚠️ Your cart is empty! Let's add some amazing products.");
        window.location.href = "../index.html";
        return;
    }

    // 2. Price Calculation Variables
    let totalItems = 0;
    let totalSellingPrice = 0;
    let totalMrp = 0;

    // Cart me rakhe har product ka price calculate karna
    cart.forEach(item => {
        // Price string format ('₹1,299') se number nikalna
        let priceValue = typeof item.price === 'string' ? parseFloat(item.price.replace(/[^0-9.-]+/g, "")) : item.price;
        if (isNaN(priceValue)) priceValue = 0;
        
        let qty = item.quantity || 1;
        totalItems += qty;
        
        let itemTotal = priceValue * qty;
        totalSellingPrice += itemTotal;
        
        // Flipkart style discount dikhane ke liye hum MRP ko selling price se thoda zyada (e.g. 25% extra) assume kar rahe hain
        let itemFakeMrp = itemTotal * 1.25; 
        totalMrp += itemFakeMrp;
    });

    // 3. Discount Amount nikalna
    let discountAmount = totalMrp - totalSellingPrice;

    // 4. HTML me saari values (Price Details) update karna
    const totalItemsLabel = document.getElementById("chk-total-items-label");
    const totalMrpLabel = document.getElementById("chk-total-mrp");
    const discountLabel = document.getElementById("chk-discount");
    const finalPayableLabel = document.getElementById("chk-final-payable");
    const savedAmountLabel = document.getElementById("chk-saved-amount");

    if (totalItemsLabel) totalItemsLabel.textContent = `Price (${totalItems} items)`;
    if (totalMrpLabel) totalMrpLabel.textContent = `₹${Math.round(totalMrp).toLocaleString()}`;
    if (discountLabel) discountLabel.textContent = `- ₹${Math.round(discountAmount).toLocaleString()}`;
    if (finalPayableLabel) finalPayableLabel.textContent = `₹${Math.round(totalSellingPrice).toLocaleString()}`;
    if (savedAmountLabel) savedAmountLabel.textContent = `₹${Math.round(discountAmount).toLocaleString()}`;

    // 🚀 5. PLACE ORDER BUTTON LOGIC
    const placeOrderBtn = document.getElementById("place-order-btn");
    
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener("click", () => {
            const form = document.getElementById("checkout-form");
            
            // Check karna ki address aur phone number wale required fields bhare hain ya nahi
            if (!form.checkValidity()) {
                form.reportValidity(); // Browser khud bata dega ki kya chhoot gaya hai
                return;
            }

            // Button ka text badal kar "Processing..." dikhana taaki real feel aaye
            placeOrderBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> PROCESSING ORDER...';
            placeOrderBtn.style.background = "#2563eb"; // Blue loading color

            // 2 Second ka delay (Processing animation ke liye), phir Success!
            setTimeout(() => {
                // Success Popup Dikhana
                alert("🎉 ORDER PLACED SUCCESSFULLY!\n\nThank you for shopping with Velnoxa. Your order is confirmed and will be delivered soon.");
                
                // 🧹 Cart ko saaf karna (Kyunki order ho chuka hai)
                localStorage.removeItem("velnoxa_cart");
                
                // 🏠 User ko wapas Home Page par bhej dena
                window.location.href = "../index.html";
            }, 1500); // 1.5 seconds wait
        });
    }
});