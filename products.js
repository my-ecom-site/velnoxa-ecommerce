// =======================================================
// 🛒 VELNOXA GLOBAL PRODUCTS LIST (DATA ONLY)
// =======================================================

let products = [
    // Purane 4 Products 
    { id: 1, name: "Men's T-Shirt", price: 799, image: "images/shirt.png", category: "Fashion" },
    { id: 2, name: "Basmati Rice", price: 599, image: "images/rice.png", category: "Groceries" },
    { id: 3, name: "Wireless Headphones", price: 1999, image: "images/headphones.png", category: "Electronics" },
    { id: 4, name: "Smartphone", price: 14999, image: "images/mobile.png", category: "Mobiles" },
    
    // Naye 8 Mega-Store Products
    { id: 5, name: "Smart Watch Series 8", price: 2499, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
    { id: 6, name: "Sports Running Shoes", price: 1299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80", category: "Footwear" },
    { id: 7, name: "Pro Gaming Laptop", price: 55000, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
    { id: 8, name: "Blue Denim Jacket", price: 1499, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=300&q=80", category: "Fashion" },
    { id: 9, name: "Pure Organic Honey", price: 350, image: "images/rice.png", category: "Groceries" },
    { id: 10, name: "Mini Bluetooth Speaker", price: 899, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
    { id: 11, name: "Espresso Coffee Maker", price: 3499, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=300&q=80", category: "Electronics" },
    { id: 12, name: "Classic Aviator Sunglasses", price: 599, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=300&q=80", category: "Fashion" }
];

const customAdminProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];

if (customAdminProducts.length > 0) {
    products = [...customAdminProducts, ...products];
}