// Food Data
let foods = [];
// Cart
let cart = JSON.parse(localStorage.getItem("cloudBiteCart")) || [];

// Selected category
let selectedCategory = "All";

// DOM Elements
const foodContainer = document.getElementById("foodContainer");
const cartCount = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");

// Display Food
function displayFoods(foodList) {

    foodContainer.innerHTML = "";

    if (foodList.length === 0) {
        foodContainer.innerHTML = "<p>No food items found.</p>";
        return;
    }

    foodList.forEach(food => {

        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}"
             onerror="this.onerror=null;this.src='images/food-placeholder.svg';">

            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>

                <div class="food-bottom">
                    <span class="price">₹${food.price}</span>

                    <button class="add-btn"
                    onclick="addToCart(${food.id})">
                    Add to Cart
                    </button>
                </div>
            </div>
        `;

        foodContainer.appendChild(card);
    });
}

// Add to Cart
function addToCart(foodId) {

    const food = foods.find(item => item.id === foodId);

    let savedCart = JSON.parse(localStorage.getItem("cloudBiteCart")) || [];

    const existingItem = savedCart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        savedCart.push({
            ...food,
            quantity: 1
        });
    }

    localStorage.setItem("cloudBiteCart", JSON.stringify(savedCart));

    cart = savedCart;

    updateCartCount();

    alert(food.name + " added to cart!");
}

// Update Cart Counter
function updateCartCount() {

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    cartCount.textContent = totalItems;
}

// Show Cart
document.getElementById("cartBtn").addEventListener("click", function() {
    window.location.href = "cart.html";
});

// Filter Food
function filterFoods() {

    const searchText = searchInput.value.toLowerCase();

    const filteredFoods = foods.filter(food => {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    displayFoods(filteredFoods);
}

// Category Buttons
categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterFoods();
    });
});

// Search
searchInput.addEventListener("input", filterFoods);

// Initial Display
loadFoods();

async function loadFoods() {
    try {
        const response = await fetch("http://127.0.0.1:5000/api/foods");

        if (!response.ok) {
            throw new Error("Failed to load foods");
        }

        const data = await response.json();

        foods = data.map(food => ({
            ...food,
            price: Number(food.price)
        }));

        filterFoods();

    } catch (error) {
        console.error("Food loading error:", error);
        foodContainer.innerHTML = "<p>Unable to load foods.</p>";
    }
}