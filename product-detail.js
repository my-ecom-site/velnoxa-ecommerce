// =======================================================
// 📦 VELNOXA DYNAMIC PRODUCT DETAIL LOGIC (FLIPKART MODE)
// =======================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. URL se product ID nikalna
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id'); 

    if (!productId) {
        console.error("Product ID is missing in URL!");
        return;
    }

    // 2. Products load karna (Main Store + Admin Custom Products)
    let allStoreProducts = (typeof products !== 'undefined') ? [...products] : [];
    const adminProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];
    
    adminProducts.forEach(ap => {
        if (!allStoreProducts.some(p => p.id == ap.id)) {
            allStoreProducts.unshift(ap);
        }
    });

    const currentProduct = allStoreProducts.find(p => p.id == productId);

    if (currentProduct) {
        // 3. HTML Elements me Data Daalna
        const detailName = document.getElementById("detail-name");
        const detailImg = document.getElementById("detail-img");
        const detailPrice = document.getElementById("detail-price");
        const detailCat = document.getElementById("detail-category");

        if (detailName) detailName.textContent = currentProduct.name;
        
        if (detailImg) {
            detailImg.src = currentProduct.image.startsWith("data:image") || currentProduct.image.startsWith("http") ? currentProduct.image : `../${currentProduct.image}`;
            detailImg.onerror = function() { this.src = '../images/logo.png'; };
        }
        
        if (detailPrice) {
            detailPrice.textContent = typeof currentProduct.price === 'string' ? currentProduct.price : `₹${currentProduct.price}`;
        }
        
        if (detailCat) {
            detailCat.textContent = currentProduct.category || "General Store";
        }
        
        // 🛒 ADD TO CART LOGIC
        const addToCartBtn = document.getElementById("add-to-cart");
        if (addToCartBtn) {
            addToCartBtn.addEventListener("click", () => {
                let cart = JSON.parse(localStorage.getItem("velnoxa_cart")) || [];
                let existingItem = cart.find(item => item.id == currentProduct.id);

                if (existingItem) {
                    existingItem.quantity = (existingItem.quantity || 1) + 1;
                } else {
                    currentProduct.quantity = 1;
                    cart.push(currentProduct);
                }
                localStorage.setItem("velnoxa_cart", JSON.stringify(cart));
                alert("🛒 Product added to cart successfully!");
                if (typeof updateCartCountGlobal === "function") updateCartCountGlobal();
            });
        }

        // ❤️ WISHLIST BUTTON LOGIC (With FontAwesome Icons)
        const wishBtn = document.getElementById("detail-wishlist");
        if (wishBtn) {
            let wishlist = JSON.parse(localStorage.getItem("velnoxa_wishlist")) || [];
            const isExist = wishlist.some(item => item.id == currentProduct.id);
            
            wishBtn.innerHTML = isExist ? '<i class="fa-solid fa-heart" style="color: #ef4444;"></i>' : '<i class="fa-regular fa-heart"></i>';
            
            wishBtn.addEventListener("click", () => {
                let currentWishlist = JSON.parse(localStorage.getItem("velnoxa_wishlist")) || [];
                const existIndex = currentWishlist.findIndex(item => item.id == currentProduct.id);
                
                if (existIndex > -1) {
                    currentWishlist.splice(existIndex, 1);
                } else {
                    currentWishlist.push(currentProduct);
                }
                localStorage.setItem("velnoxa_wishlist", JSON.stringify(currentWishlist));
                
                const nowExist = currentWishlist.some(item => item.id == currentProduct.id);
                wishBtn.innerHTML = nowExist ? '<i class="fa-solid fa-heart" style="color: #ef4444;"></i>' : '<i class="fa-regular fa-heart"></i>';
            });
        }

        // 🚀 BUY NOW LOGIC (Direct Checkout - Flipkart Style)
        const buyNowBtn = document.getElementById("buy-now-btn");
        if (buyNowBtn) {
            buyNowBtn.addEventListener("click", () => {
                let cart = JSON.parse(localStorage.getItem("velnoxa_cart")) || [];
                let existingItem = cart.find(item => item.id == currentProduct.id);

                if (!existingItem) {
                    currentProduct.quantity = 1;
                    cart.push(currentProduct);
                    localStorage.setItem("velnoxa_cart", JSON.stringify(cart));
                }

                // ⚡ User ko seedha checkout.html par redirect karo
                window.location.href = "checkout.html"; 
            });
        }

        // 🔗 SHARE BUTTON LOGIC
        const shareBtn = document.getElementById("share-btn");
        if (shareBtn) {
            shareBtn.addEventListener("click", () => {
                const currentUrl = window.location.href;
                navigator.clipboard.writeText(currentUrl).then(() => {
                    alert("🔗 Link copied to clipboard! Share it anywhere!");
                }).catch(err => {
                    console.error("Could not copy link: ", err);
                });
            });
        }

    } else {
        // ⚠️ PRODUCT NOT FOUND UI
        const mainContent = document.querySelector(".fk-detail-container") || document.body;
        mainContent.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; width: 100%;">
                <h2 style="color: #ef4444; margin-bottom: 15px;">⚠️ Product Not Found!</h2>
                <a href="../index.html" style="background: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px; font-weight: bold;">Go Back Home</a>
            </div>
        `;
    }
});