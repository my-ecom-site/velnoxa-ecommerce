// =======================================================
// 🔍 VELNOXA LIVE SEARCH (STRICT FIRST-LETTER MATCHING)
// =======================================================

const productContainer = document.getElementById("product-container");

function getAllStoreProducts() {
    let allProducts = (typeof products !== 'undefined') ? [...products] : [];
    const customProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];
    return [...customProducts, ...allProducts];
}

document.addEventListener("DOMContentLoaded", () => {
    const allStoreProducts = getAllStoreProducts();
    
    if (productContainer) {
        renderProducts(allStoreProducts);
    }

    const allInputs = document.querySelectorAll("input");
    
    allInputs.forEach(input => {
        if (input.placeholder && input.placeholder.toLowerCase().includes("search")) {
            
            const searchParent = input.parentElement;
            searchParent.style.position = "relative";

            const suggestionBox = document.createElement("div");
            suggestionBox.className = "search-suggestions";
            searchParent.appendChild(suggestionBox);

            input.addEventListener("input", (e) => {
                const searchQuery = e.target.value.toLowerCase().trim();
                
                if (searchQuery.length === 0) {
                    suggestionBox.style.display = "none";
                    renderProducts(allStoreProducts);
                    return;
                }

                // 🚀 STRICT FILTER LOGIC: Sirf pehle letter se match karega
                const filteredProducts = allStoreProducts.filter(product => {
                    // Ek space add karte hain taaki har naya word alag se check ho sake
                    const exactName = " " + product.name.toLowerCase();
                    const exactCat = " " + (product.category || "").toLowerCase();
                    const exactQuery = " " + searchQuery;
                    
                    return exactName.includes(exactQuery) || exactCat.includes(exactQuery);
                });

                suggestionBox.innerHTML = "";
                
                if (filteredProducts.length > 0) {
                    filteredProducts.forEach(product => {
                        suggestionBox.innerHTML += `
                            <a href="pages/product-detail.html?id=${product.id}" class="suggestion-item">
                                <img src="${product.image}" onerror="this.src='images/logo.png'">
                                <span>${product.name}</span>
                            </a>
                        `;
                    });
                } else {
                    suggestionBox.innerHTML = `<div style="padding: 15px; text-align: center; color: #ef4444; font-weight: bold;">No matching products 😕</div>`;
                }

                suggestionBox.style.display = "block";
                renderProducts(filteredProducts);
            });

            document.addEventListener("click", (event) => {
                if (!searchParent.contains(event.target)) {
                    suggestionBox.style.display = "none";
                }
            });
        }
    });
});

// HTML Render Code waisa hi rahega
function renderProducts(productsList) {
    if (!productContainer) return;
    productContainer.innerHTML = ""; 

    if (productsList.length === 0) {
        productContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <h2 style="color: #ef4444; margin-bottom: 15px;">🔍 No Products Found!</h2>
            </div>`;
        return;
    }

    productsList.forEach(product => {
        let savedWish = JSON.parse(localStorage.getItem("velnoxa_wishlist")) || [];
        const isWishlisted = savedWish.some(item => item.id == product.id);
        const heartIcon = isWishlisted ? "❤️" : "🤍";
        const bgStyle = isWishlisted ? "background: #ffe4e6;" : "background: #ffffff;";
        let displayPrice = typeof product.price === 'string' ? product.price : `₹${product.price}`;

        productContainer.innerHTML += `
        <div class="product-card" style="position: relative;">
            <span class="discount">20% OFF</span>
            <button class="wishlist-btn" data-id="${product.id}" onclick="toggleWishlist('${product.id}')" style="position: absolute; top: 10px; right: 10px; ${bgStyle} border: 1px solid #e2e8f0; font-size: 18px; cursor: pointer; width: 35px; height: 35px; border-radius: 50%; z-index: 10;">
                ${heartIcon}
            </button>
            <a href="pages/product-detail.html?id=${product.id}" style="text-decoration: none; color: inherit; display: block;">
                <img src="${product.image}" onerror="this.src='images/logo.png'">
                <h3>${product.name}</h3>
            </a>
            <div class="rating">⭐⭐⭐⭐⭐</div>
            <p class="price">${displayPrice}</p>
            <button class="add-cart" data-id="${product.id}">🛒 Add To Cart</button>
        </div>
        `;
    });
}