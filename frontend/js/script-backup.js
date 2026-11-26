// Food Data
const foods = [
   {
        id: 1, name: "Margherita Pizza", category: "Pizza",
        price: 249, description: "Classic pizza with tomato and mozzarella.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2, name: "Pepperoni Pizza", category: "Pizza",
        price: 299, description: "Loaded with cheese and pepperoni.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3, name: "Farmhouse Pizza", category: "Pizza",
        price: 279, description: "Capsicum, onions and mushrooms.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4, name: "Cheese Burst Pizza", category: "Pizza",
        price: 329, description: "Extra cheesy pizza with cheese-filled crust.",
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5, name: "BBQ Chicken Pizza", category: "Pizza",
        price: 349, description: "BBQ sauce, chicken and mozzarella.",
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6, name: "Mexican Pizza", category: "Pizza",
        price: 299, description: "Spicy beans, jalapenos and fresh vegetables.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7, name: "Paneer Tikka Pizza", category: "Pizza",
        price: 319, description: "Tandoori paneer with peppers and onions.",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8, name: "Veggie Supreme", category: "Pizza",
        price: 289, description: "Loaded with fresh garden vegetables.",
        image: "https://images.unsplash.com/photo-1548365328-9f547fb0953d?auto=format&fit=crop&w=800&q=80"
    },

    // ================= BURGERS =================
    {
        id: 9, name: "Classic Burger", category: "Burger",
        price: 149, description: "Juicy burger with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10, name: "Cheese Burger", category: "Burger",
        price: 199, description: "Burger with melted cheese and lettuce.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11, name: "Double Patty Burger", category: "Burger",
        price: 249, description: "Double patties with a soft toasted bun.",
        image: "https://images.unsplash.com/photo- burger?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12, name: "Veggie Burger", category: "Burger",
        price: 169, description: "Crispy vegetable patty with fresh greens.",
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 13, name: "Paneer Burger", category: "Burger",
        price: 199, description: "Spiced paneer patty with creamy sauce.",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 14, name: "Crispy Chicken Burger", category: "Burger",
        price: 229, description: "Crunchy chicken with fresh lettuce.",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 15, name: "Mushroom Burger", category: "Burger",
        price: 189, description: "Mushroom patty with savoury sauce.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 16, name: "Spicy Burger", category: "Burger",
        price: 179, description: "Spicy patty with jalapenos and sauce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },

    // ================= INDIAN =================
    {
        id: 17, name: "Paneer Butter Masala", category: "Indian",
        price: 269, description: "Paneer in rich creamy tomato gravy.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 18, name: "Dal Makhani", category: "Indian",
        price: 229, description: "Slow-cooked creamy black lentils.",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 19, name: "Shahi Paneer", category: "Indian",
        price: 259, description: "Paneer in a rich royal creamy gravy.",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 20, name: "Chole Bhature", category: "Indian",
        price: 179, description: "Spicy chickpeas with fluffy bhature.",
        image: "https://images.unsplash.com/photo-1626132647523-66f1f1b8b9d3?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 21, name: "Veg Biryani", category: "Indian",
        price: 199, description: "Aromatic rice with spices and vegetables.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 22, name: "Butter Chicken", category: "Indian",
        price: 299, description: "Chicken in a buttery tomato gravy.",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 23, name: "Masala Dosa", category: "Indian",
        price: 149, description: "Crispy dosa filled with potato masala.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 24, name: "Palak Paneer", category: "Indian",
        price: 239, description: "Paneer cubes in fresh spinach gravy.",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 25, name: "Veg Fried Rice", category: "Indian",
        price: 179, description: "Rice tossed with vegetables and spices.",
        image: "https://images.unsplash.com/photo-1603133872878-1c8c7a6b8b1e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 26, name: "Malai Kofta", category: "Indian",
        price: 269, description: "Soft koftas in creamy gravy.",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80"
    },

    // ================= DRINKS =================
    {
        id: 27, name: "Cold Coffee", category: "Drinks",
        price: 129, description: "Chilled creamy coffee.",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 28, name: "Fresh Lemonade", category: "Drinks",
        price: 79, description: "Refreshing lemon drink with ice.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 29, name: "Strawberry Smoothie", category: "Drinks",
        price: 149, description: "Fresh strawberries blended into a smoothie.",
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 30, name: "Mango Shake", category: "Drinks",
        price: 119, description: "Creamy mango milkshake.",
        image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 31, name: "Chocolate Shake", category: "Drinks",
        price: 139, description: "Rich chocolate milkshake.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 32, name: "Orange Juice", category: "Drinks",
        price: 99, description: "Freshly squeezed orange juice.",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 33, name: "Iced Tea", category: "Drinks",
        price: 89, description: "Chilled lemon iced tea.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 34, name: "Mint Mojito", category: "Drinks",
        price: 119, description: "Mint, lime and refreshing soda.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=80"
    },

    // ================= DESSERTS =================
    {
        id: 35, name: "Chocolate Brownie", category: "Dessert",
        price: 119, description: "Rich chocolate brownie.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 36, name: "Chocolate Cake", category: "Dessert",
        price: 149, description: "Soft chocolate cake with creamy layers.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 37, name: "Vanilla Ice Cream", category: "Dessert",
        price: 89, description: "Classic creamy vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 38, name: "Strawberry Cheesecake", category: "Dessert",
        price: 179, description: "Creamy cheesecake topped with strawberries.",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 39, name: "Chocolate Donut", category: "Dessert",
        price: 99, description: "Soft donut covered in chocolate.",
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 40, name: "Waffles", category: "Dessert",
        price: 159, description: "Golden waffles with syrup.",
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 41, name: "Cupcake", category: "Dessert",
        price: 89, description: "Soft cupcake topped with cream.",
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 42, name: "Gulab Jamun", category: "Dessert",
        price: 79, description: "Soft sweet dumplings in sugar syrup.",
        image: "https://images.unsplash.com/photo-1666190092159-4c2d3e9f1e39?auto=format&fit=crop&w=800&q=80"
    },

    // ================= SNACKS =================
    {
        id: 43, name: "French Fries", category: "Snacks",
        price: 99, description: "Crispy golden potato fries.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 44, name: "Garlic Bread", category: "Snacks",
        price: 129, description: "Toasted bread with garlic butter.",
        image: "https://images.unsplash.com/photo-1619531040576-3e2d3d4d7b7b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 45, name: "Veg Sandwich", category: "Snacks",
        price: 119, description: "Fresh vegetable sandwich.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 46, name: "Cheese Sandwich", category: "Snacks",
        price: 149, description: "Grilled sandwich with melted cheese.",
        image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 47, name: "Veg Momos", category: "Snacks",
        price: 129, description: "Steamed dumplings with spicy chutney.",
        image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 48, name: "Spring Rolls", category: "Snacks",
        price: 139, description: "Crispy rolls stuffed with vegetables.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 49, name: "Nachos", category: "Snacks",
        price: 149, description: "Crunchy nachos with cheese dip.",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 50, name: "Onion Rings", category: "Snacks",
        price: 109, description: "Crispy golden onion rings.",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80"
    }
];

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
displayFoods(foods);