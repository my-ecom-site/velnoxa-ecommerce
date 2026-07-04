// =======================================================
// ❤️ VELNOXA MASTER WISHLIST SYSTEM (ADMIN READY)
// =======================================================

let wishlist = JSON.parse(localStorage.getItem("velnoxa_wishlist")) || [];

document.addEventListener("DOMContentLoaded", () => {
    updateWishlistCount();
    setupWishlistButtons();
    
    // Agar hum wishlist.html page par hain aur wahan render function hai, toh call karein
    if (document.getElementById("wishlist-container") && typeof renderWishlistPage === 'function') {
        renderWishlistPage();
    }
});

function updateWishlistCount() {
    // Sabhi wishlist badges dhoondho (multiple navbar ho sakte hain)
    const wishlistCountBadges = document.querySelectorAll("#wishlist-count");
    wishlistCountBadges.forEach(badge => {
        badge.textContent = wishlist.length;
    });
}

// 🚀 MAIN FIX: toggleWishlist ab har tarah ke products (Number aur PRD...) ko handle karega
window.toggleWishlist = function(productId) {
    // 1. Dono lists merge karo (Original + Admin Products)
    let allStoreProducts = (typeof products !== 'undefined') ? [...products] : [];
    const customProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];
    allStoreProducts = [...customProducts, ...allStoreProducts];

    // 2. parseInt HATA DIYA: Loose equality (==) se Number aur Text dono match ho jayenge
    const product = allStoreProducts.find(p => p.id == productId);
    
    if (!product) {
        console.error("⚠️ Product not found in system!");
        return;
    }

    const existingIndex = wishlist.findIndex(item => item.id == productId);
    
    // Sabhi buttons ko dhoondhna jinpar ye product ID hai
    const buttons = document.querySelectorAll(`.wishlist-btn[data-id="${productId}"]`);

    if (existingIndex > -1) {
        // Remove from wishlist
        wishlist.splice(existingIndex, 1);
        buttons.forEach(btn => {
            btn.innerHTML = "🤍";
            btn.style.background = "#ffffff";
        });
        
        if (typeof showToast === 'function') showToast("🤍 Removed from Wishlist!");
        else alert(`🤍 Removed "${product.name}" from Wishlist`);
    } else {
        // Add to wishlist
        wishlist.push(product);
        buttons.forEach(btn => {
            btn.innerHTML = "❤️";
            btn.style.background = "#ffe4e6";
        });
        
        if (typeof showToast === 'function') showToast("❤️ Added to Wishlist!");
        else alert(`❤️ Added "${product.name}" to Wishlist`);
    }

    localStorage.setItem("velnoxa_wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    
    // Agar hum wishlist page par hi hain aur item remove kiya hai, toh page update karo
    if (document.getElementById("wishlist-container") && typeof renderWishlistPage === 'function') {
        renderWishlistPage();
    }
}

// Page load par check karega kaun-kaun se buttons red hone chahiye
function setupWishlistButtons() {
    const wishButtons = document.querySelectorAll(".wishlist-btn");
    wishButtons.forEach(btn => {
        const id = btn.getAttribute("data-id");
        
        // parseInt HATA DIYA: Taki PRD id bhi check ho sake
        const isExist = wishlist.some(item => item.id == id);
        
        if (isExist) {
            btn.innerHTML = "❤️";
            btn.style.background = "#ffe4e6";
        } else {
            btn.innerHTML = "🤍";
            btn.style.background = "#ffffff";
        }
    });
}