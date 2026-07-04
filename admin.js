document.addEventListener("DOMContentLoaded", () => {
    const adminForm = document.getElementById("admin-product-form");
    const inventoryTable = document.getElementById("admin-inventory-table");
    const formTitle = document.getElementById("form-title");
    const submitBtn = document.getElementById("submit-btn");
    const cancelEditBtn = document.getElementById("cancel-edit-btn");

    // Inputs
    const pIdInput = document.getElementById("admin-p-id");
    const pNameInput = document.getElementById("admin-p-name");
    const pPriceInput = document.getElementById("admin-p-price");
    const pCategoryInput = document.getElementById("admin-p-category");
    const pImageInput = document.getElementById("admin-p-image");
    const pImageOldHidden = document.getElementById("admin-p-image-old");

    if (!adminForm || !inventoryTable) return;

    // 1. FUNCTION: Load Inventory Table
    function loadInventoryTable() {
        inventoryTable.innerHTML = "";
        let customProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];

        if (customProducts.length === 0) {
            inventoryTable.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px; color: #94a3b8;">No custom products added yet!</td></tr>`;
            return;
        }

        customProducts.forEach(product => {
            const tr = document.createElement("tr");
            tr.style.borderBottom = "1px solid #f1f5f9";
            tr.innerHTML = `
                <td style="padding: 10px;"><img src="${product.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;" onerror="this.src='../images/logo.png'"></td>
                <td style="padding: 10px; font-weight: 500; color: #334155;">${product.name}</td>
                <td style="padding: 10px; color: #64748b;"><span style="background: #e2e8f0; padding: 2px 8px; border-radius: 12px; font-size: 12px;">${product.category}</span></td>
                <td style="padding: 10px; font-weight: bold; color: #0f172a;">₹${product.price}</td>
                <td style="padding: 10px; text-align: center;">
                    <button class="edit-btn" data-id="${product.id}" style="background: #e0f2fe; color: #0369a1; border: none; padding: 6px 10px; border-radius: 4px; cursor: pointer; margin-right: 5px;"><i class="fa-solid fa-pen-to-square"></i> Edit</button>
                    <button class="delete-btn" data-id="${product.id}" style="background: #fee2e2; color: #b91c1c; border: none; padding: 6px 10px; border-radius: 4px; cursor: pointer;"><i class="fa-solid fa-trash"></i> Delete</button>
                </td>
            `;
            inventoryTable.appendChild(tr);
        });

        attachActionListeners();
    }

    function attachActionListeners() {
        let customProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];

        // Delete Logic
        document.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", function() {
                const idToDelete = this.getAttribute("data-id");
                if(confirm("❌ Delete this product?")) {
                    customProducts = customProducts.filter(p => p.id != idToDelete);
                    localStorage.setItem("velnoxa_custom_products", JSON.stringify(customProducts));
                    loadInventoryTable();
                    resetAdminForm();
                }
            });
        });

        // Edit Logic
        document.querySelectorAll(".edit-btn").forEach(btn => {
            btn.addEventListener("click", function() {
                const idToEdit = this.getAttribute("data-id");
                const targetProduct = customProducts.find(p => p.id == idToEdit);

                if (targetProduct) {
                    pIdInput.value = targetProduct.id;
                    pNameInput.value = targetProduct.name;
                    pPriceInput.value = targetProduct.price;
                    pCategoryInput.value = targetProduct.category;
                    pImageOldHidden.value = targetProduct.image; // Purani photo backup rakh li
                    
                    // Edit mode me file input required nahi rahega takia bina photo badle bhi text save ho sake
                    pImageInput.removeAttribute("required");

                    formTitle.textContent = "✏️ Edit Product Details";
                    submitBtn.textContent = "💾 Update Product Changes";
                    submitBtn.style.background = "#059669";
                    cancelEditBtn.style.display = "block";
                    
                    adminForm.scrollIntoView({ behavior: "smooth" });
                }
            });
        });
    }

    // 🚀 FORM SUBMIT LOGIC WITH IMAGE READER
    adminForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const id = pIdInput.value;
        const name = pNameInput.value.trim();
        const price = parseInt(pPriceInput.value);
        const category = pCategoryInput.value;
        const file = pImageInput.files[0];

        let customProducts = JSON.parse(localStorage.getItem("velnoxa_custom_products")) || [];

        // Function jo product ko final save karega list me
        const saveProductData = (imageDataString) => {
            if (id) {
                // UPDATE MODE
                customProducts = customProducts.map(p => {
                    if (p.id == id) {
                        return { id: p.id, name, price, category, image: imageDataString };
                    }
                    return p;
                });
                alert("💾 Product updated successfully!");
            } else {
                // ADD MODE
                const newProduct = { id: Date.now(), name, price, category, image: imageDataString };
                customProducts.unshift(newProduct);
                alert("🎉 New product added successfully!");
            }

            localStorage.setItem("velnoxa_custom_products", JSON.stringify(customProducts));
            resetAdminForm();
            loadInventoryTable();
        };

        // File compression & Reader logic
        if (file) {
            const reader = new FileReader();
            reader.onloadend = function() {
                saveProductData(reader.result); // Base64 image data string pass hui
            };
            reader.readAsDataURL(file);
        } else if (id) {
            // Agar edit karte waqt nayi file nahi select ki, toh purani photo use karo
            saveProductData(pImageOldHidden.value);
        } else {
            alert("⚠️ Please choose an image file!");
        }
    });

    function resetAdminForm() {
        adminForm.reset();
        pIdInput.value = "";
        pImageOldHidden.value = "";
        pImageInput.setAttribute("required", "required"); // Dobara required kar diya add mode ke liye
        formTitle.textContent = "📦 Add New Product (Flipkart Seller Mode)";
        submitBtn.textContent = "🚀 Add Product To Store";
        submitBtn.style.background = "#2563eb";
        cancelEditBtn.style.display = "none";
    }

    cancelEditBtn.addEventListener("click", resetAdminForm);
    loadInventoryTable();
});