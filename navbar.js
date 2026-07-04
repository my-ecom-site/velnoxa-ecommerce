// =======================================================
// 🌐 VELNOXA SMART UNIVERSAL NAVBAR WITH LOCAL DATA FILTER
// =======================================================

document.addEventListener("DOMContentLoaded", () => {
    const navbarPlaceholder = document.getElementById("navbar-placeholder");
    if (!navbarPlaceholder) return;

    const isInsidePages = window.location.pathname.includes("/pages/");
    const basePath = isInsidePages ? "../" : "";
    const pagesPath = isInsidePages ? "" : "pages/";

    navbarPlaceholder.innerHTML = `
    <header>
        <nav class="navbar">
            <div class="nav-top-row">
                <div class="nav-left">
                    <a href="${basePath}index.html" class="logo">
                        <img src="${basePath}images/logo.png" alt="Velnoxa Logo" onerror="this.src='https://via.placeholder.com/150x40?text=Velnoxa'">
                    </a>
                </div>

                <div class="nav-right">
                    <a href="${basePath}index.html" class="nav-icon-link">
                        <i class="fa-solid fa-house"></i> <span class="nav-text">Home</span>
                    </a>
                    <a href="${basePath}${pagesPath}profile.html" class="nav-icon-link">
                        <i class="fa-solid fa-user"></i> <span class="nav-text">Profile</span>
                    </a> 
                    <a href="${basePath}${pagesPath}wishlist.html" class="nav-icon-link">
                        <i class="fa-solid fa-heart"></i> <span class="nav-text">Wishlist</span>
                    </a>
                    <a href="${basePath}${pagesPath}cart.html" class="nav-icon-link">
                        <i class="fa-solid fa-cart-shopping"></i> <span id="cart-count">0</span>
                    </a>
                </div>
            </div>

            <div class="nav-search-row" style="position: relative;">
                <select id="cat-select">
                    <option value="All">All</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mobiles">Mobiles</option>
                    <option value="Footwear">Footwear</option>
                </select>
                <input type="text" id="search-bar" placeholder="Search for products..." autocomplete="off">
                <button type="button" id="search-btn"><i class="fa-solid fa-magnifying-glass"></i></button>
                
                <div id="search-suggestions" style="position: absolute; top: 100%; left: 0; width: 100%; background: white; border: 1px solid #cbd5e1; border-top: none; z-index: 999; display: none; border-radius: 0 0 4px 4px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"></div>
            </div>
        </nav>
    </header>
    `;

    updateCartCountGlobal();
    initLiveSearchLogic(); 
});

function updateCartCountGlobal() {
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) {
        const cart = JSON.parse(localStorage.getItem("velnoxa_cart")) || [];
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCountEl.textContent = totalItems;
    }
}

// ⚡ LIVE SEARCH WORKING LOGIC WITH LOCAL DATA BACKUP
function initLiveSearchLogic() {
    const searchBar = document.getElementById("search-bar");
    const suggestionsBox = document.getElementById("search-suggestions");
    const searchBtn = document.getElementById("search-btn");

    if (!searchBar || !suggestionsBox) return;

    // 📦 Aapka products ka data humne yahan backup ke liye rakh diya hai
    const localProducts = [
        { id: 1, name: "Men's T-Shirt", price: 799, image: "images/shirt.png", category: "Fashion" },
        { id: 2, name: "Basmati Rice", price: 599, image: "images/rice.png", category: "Groceries" },
        { id: 3, name: "Wireless Headphones", price: 1999, image: "images/headphones.png", category: "Electronics" },
        { id: 4, name: "Smartphone", price: 14999, image: "images/mobile.png", category: "Mobiles" },
        { id: 5, name: "Smart Watch Series 8", price: 2499, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
        { id: 6, name: "Sports Running Shoes", price: 1299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80", category: "Footwear" },
        { id: 7, name: "Pro Gaming Laptop", price: 55000, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
        { id: 8, name: "Blue Denim Jacket", price: 1499, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=300&q=80", category: "Fashion" },
        { id: 9, name: "Pure Organic Honey", price: 350, image: "images/rice.png", category: "Groceries" },
        { id: 10, name: "Mini Bluetooth Speaker", price: 899, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
        { id: 11, name: "Espresso Coffee Maker", price: 3499, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
        { id: 12, name: "Classic Aviator Sunglasses", price: 599, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=300&q=80", category: "Fashion" }
    ];

    // Global variable se data uthao, agar nahi mile toh local list use karo
    const currentProductsList = (typeof products !== 'undefined') ? products : localProducts;

searchBar.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        suggestionsBox.innerHTML = "";

        if (query === "") {
            suggestionsBox.style.display = "none";
            return;
        }

        const catSelectElement = document.getElementById("cat-select");
        const selectedCat = catSelectElement ? catSelectElement.value : "All";

        let matchedProducts = currentProductsList.filter(p => p.name.toLowerCase().startsWith(query));

        if (selectedCat !== "All") {
            matchedProducts = matchedProducts.filter(p => p.category === selectedCat);
        }

        if (matchedProducts.length === 0) {
            suggestionsBox.innerHTML = `<div style="padding: 10px; color: #64748b; font-size: 14px;">No products found starting with "${e.target.value}" in ${selectedCat}...</div>`;
        } else {
            matchedProducts.slice(0, 5).forEach(product => {
                const div = document.createElement("div");
                div.style.padding = "10px 15px";
                div.style.cursor = "pointer";
                div.style.borderBottom = "1px solid #f1f5f9";
                div.style.fontSize = "14px";
                div.style.color = "#1e293b";
                div.innerHTML = `🔍 ${product.name}`;
                
                div.addEventListener("click", () => {
                    const isInsidePages = window.location.pathname.includes("/pages/");
                    const prefix = isInsidePages ? "" : "pages/";
                    window.location.href = `${prefix}product-detail.html?id=${product.id}`;
                });
                suggestionsBox.appendChild(div);
            });
        }

        // 🚀 BULLETPROOF CSS FIX: Search bar ki live position nikal kar dropdown ko theek uske niche chipkao
        const rect = searchBar.getBoundingClientRect();
        suggestionsBox.style.position = "fixed";
        suggestionsBox.style.top = `${rect.bottom + window.scrollY}px`;
        suggestionsBox.style.left = `${rect.left + window.scrollX}px`;
        suggestionsBox.style.width = `${rect.width}px`;
        suggestionsBox.style.zIndex = "99999"; // Sabse upar dikhane ke liye
        suggestionsBox.style.background = "white";
        suggestionsBox.style.display = "block";
    });

    document.addEventListener("click", (e) => {
        if (e.target !== searchBar) suggestionsBox.style.display = "none";
    });

    const triggerSearch = () => {
        const query = searchBar.value.toLowerCase().trim();
        if (typeof renderProducts === "function") {
            let filtered = currentProductsList.filter(p => p.name.toLowerCase().startsWith(query));
            const catSelectElement = document.getElementById("cat-select");
            const selectedCat = catSelectElement ? catSelectElement.value : "All";
            
            if (selectedCat !== "All") {
                filtered = filtered.filter(p => p.category === selectedCat);
            }
            
            renderProducts(filtered);
            
            const sectionTitle = document.querySelector(".section-title");
            if (sectionTitle) {
                sectionTitle.innerHTML = `Search results for: <span style="color: #2563eb;">"${searchBar.value}"</span>`;
                const productContainer = document.querySelector(".product-container");
                if (productContainer) productContainer.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    };

    searchBar.addEventListener("keypress", (e) => { if (e.key === "Enter") triggerSearch(); });
    if (searchBtn) searchBtn.addEventListener("click", triggerSearch);
}