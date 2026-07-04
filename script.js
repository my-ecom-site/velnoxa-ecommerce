// ==========================================
// 🌟 1. FLIPKART/AMAZON STYLE TOAST NOTIFICATION
// ==========================================
const toastStyle = document.createElement('style');
toastStyle.innerHTML = `
  #pro-toast {
    visibility: hidden;
    min-width: 250px;
    background-color: #1f2937;
    color: #fff;
    text-align: center;
    border-radius: 6px;
    padding: 14px 20px;
    position: fixed;
    z-index: 9999;
    left: 50%;
    bottom: 30px;
    transform: translateX(-50%);
    font-size: 15px;
    font-weight: 500;
    box-shadow: 0px 8px 16px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
  #pro-toast.show {
    visibility: visible;
    animation: fadein 0.4s, fadeout 0.4s 2.5s;
  }
  @keyframes fadein {
    from {bottom: 0; opacity: 0;} 
    to {bottom: 30px; opacity: 1;}
  }
  @keyframes fadeout {
    from {bottom: 30px; opacity: 1;} 
    to {bottom: 0; opacity: 0;}
  }
`;
document.head.appendChild(toastStyle);

// HTML me Toast ka dibba add karna
const toastDiv = document.createElement('div');
toastDiv.id = "pro-toast";
document.body.appendChild(toastDiv);

// Notification chalane ka function
window.showToast = function(message) {
    const toast = document.getElementById("pro-toast");
    toast.innerHTML = '<i class="fa-solid fa-circle-check" style="color: #4ade80; font-size: 18px;"></i> ' + message;
    toast.className = "show";
    setTimeout(function() { toast.className = toast.className.replace("show", ""); }, 2900);
};

// ===============================
// 🔐 2. LOGIN FUNCTIONALITY
// ===============================
const loginForm = document.querySelector(".login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailInput = document.querySelector(".input-group input[type='email']").value.trim();
        const passwordInput = document.querySelector(".input-group input[type='password']").value.trim();

        if (emailInput === "" || passwordInput === "") {
            showToast("Please enter both Email and Password.");
        } else {
            localStorage.setItem("velnoxa_active_user", emailInput);
            showToast("Login Successful! Redirecting...");
            setTimeout(() => { window.location.href = "../index.html"; }, 1500);
        }
    });
}

// =======================================================
// 🎪 3. BANNER SLIDER LOGIC
// =======================================================
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlides() {
    if (slides.length === 0) return;
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].classList.add("active");
    dots[slideIndex - 1].classList.add("active");
    setTimeout(showSlides, 4000); 
}

window.currentSlide = function(index) {
    slideIndex = index;
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));
    slides[slideIndex].classList.add("active");
    dots[slideIndex].classList.add("active");
};

// =======================================================
// 🛍️ 4. PRODUCTS RENDER LOGIC
// =======================================================
window.renderProducts = function(productList) {
    const containers = document.querySelectorAll(".product-container"); 
    if (containers.length === 0) return;

    // 🚀 SEEDHA PATH SET KARTE HAIN
    let prefix = "pages/";
    if (window.location.href.indexOf("/pages/") !== -1) { 
        prefix = ""; 
    }

    let allCardsHTML = ""; 
    productList.forEach(product => {
        // 🎯 SEEDHA INLINE CLICK LOGIC (onclick) MAIN CARD PAR LAGAYA HAI
        allCardsHTML += `
            <div class="product-card" 
                 onclick="window.location.href='${prefix}product-detail.html?id=${product.id}'" 
                 style="position: relative; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; background: white; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: 0.3s; cursor: pointer;">
                
                <span style="position: absolute; top: 10px; left: 10px; background: #ef4444; color: white; padding: 3px 8px; font-size: 12px; font-weight: bold; border-radius: 4px; z-index: 12;">-15%</span>
                
                <button class="wishlist-btn" onclick="event.stopPropagation(); showToast('Added to Wishlist!')" style="position: absolute; top: 10px; right: 10px; background: #fee2e2; border: none; color: #ef4444; width: 32px; height: 32px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 12;">
                    <i class="fa-regular fa-heart"></i>
                </button>
                
                <div style="margin-top: 25px;">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='images/logo.png'" style="width: 100%; height: 160px; object-fit: contain; margin-bottom: 10px;">
                    <h3 style="font-size: 16px; color: #1e293b; margin: 10px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-weight: 600;">${product.name}</h3>
                </div>
                
                <div class="rating" style="color: #fbbf24; font-size: 12px; margin-bottom: 5px;">⭐⭐⭐⭐⭐</div>
                <p class="price" style="font-size: 18px; font-weight: bold; color: #0f172a; margin-bottom: 15px;">₹${product.price}</p>
                
                <div style="display: flex; gap: 8px; position: relative; z-index: 12;">
                    <button class="add-cart" data-id="${product.id}" onclick="event.stopPropagation(); addToCartLogicDirect('${product.id}');" style="flex: 1; padding: 10px 5px; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; border-radius: 4px; font-weight: bold; cursor: pointer; transition: 0.2s;">
                        <i class="fa-solid fa-cart-shopping"></i> Add
                    </button>
                    <button class="buy-now" data-id="${product.id}" onclick="event.stopPropagation(); buyNowLogicDirect('${product.id}', '${prefix}');" style="flex: 1; padding: 10px 5px; border: none; background: #fb641b; color: white; border-radius: 4px; font-weight: bold; cursor: pointer; transition: 0.2s;">
                        <i class="fa-solid fa-bolt"></i> Buy Now
                    </button>
                </div>
            </div>
        `;
    });

    containers.forEach(container => {
        container.innerHTML = allCardsHTML;
        container.style.display = "grid";
        container.style.gridTemplateColumns = "repeat(auto-fit, minmax(220px, 1fr))";
        container.style.gap = "20px";
    });

    // 🛒 GLOABL HELPER FUNCTIONS FOR BUTTONS
    window.addToCartLogicDirect = function(productId) {
        const clickedProduct = productList.find(p => p.id == productId); 
        if (clickedProduct) {
            let cart = JSON.parse(localStorage.getItem("velnoxa_cart")) || [];
            let existingItem = cart.find(item => item.id == productId);
            if (existingItem) { existingItem.quantity = (existingItem.quantity || 1) + 1; } 
            else { clickedProduct.quantity = 1; cart.push(clickedProduct); }
            localStorage.setItem("velnoxa_cart", JSON.stringify(cart));
            if (typeof updateCartCountGlobal === "function") updateCartCountGlobal();
            if (typeof showToast === "function") { showToast("Item added to Cart!"); } else { alert("Item added to Cart!"); }
        }
    };

    window.buyNowLogicDirect = function(productId, pathPrefix) {
        const clickedProduct = productList.find(p => p.id == productId); 
        if (clickedProduct) {
            let cart = JSON.parse(localStorage.getItem("velnoxa_cart")) || [];
            let existingItem = cart.find(item => item.id == productId);
            if (existingItem) { existingItem.quantity = (existingItem.quantity || 1) + 1; } 
            else { clickedProduct.quantity = 1; cart.push(clickedProduct); }
            localStorage.setItem("velnoxa_cart", JSON.stringify(cart));
        }
        window.location.href = pathPrefix + "checkout.html";
    };
};