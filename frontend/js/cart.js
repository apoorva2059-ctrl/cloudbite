// Load cart from browser storage
let cart = JSON.parse(localStorage.getItem("cloudBiteCart")) || [];

const cartPageContainer =
    document.getElementById("cartPageContainer");

// Save cart
function saveCart() {
    localStorage.setItem("cloudBiteCart", JSON.stringify(cart));
}

// Calculate total
function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    return total;
}

// Display Cart
function displayCart() {

    cartPageContainer.innerHTML = "";

    if (cart.length === 0) {

        cartPageContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your cart is empty 🛒</h2>
                <p>Add some delicious food to get started!</p>
                <a href="index.html#menu" class="hero-btn">
                    Explore Menu
                </a>
            </div>
        `;

        return;
    }

    let cartHTML = `
        <div class="cart-layout">
            <div class="cart-items">
    `;

    cart.forEach(item => {

        cartHTML += `
            <div class="cart-item">

                <img src="${item.image}"
                     alt="${item.name}"
                     onerror="this.onerror=null;this.src='images/food-placeholder.svg';">

                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price} per item</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>
                </div>

                <div class="cart-item-price">
                    ₹${item.price * item.quantity}

                    <button class="remove-btn"
                            onclick="removeItem(${item.id})">
                        Remove
                    </button>
                </div>

            </div>
        `;
    });

    cartHTML += `
            </div>

            <div class="order-summary">

                <h2>Order Summary</h2>

                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>₹${calculateTotal()}</span>
                </div>

                <div class="summary-row">
                    <span>Delivery Fee</span>
                    <span>₹40</span>
                </div>

                <div class="summary-row total-row">
                    <span>Total</span>
                    <span>₹${calculateTotal() + 40}</span>
                </div>

                <button class="checkout-btn"
                        onclick="checkout()">
                    Proceed to Checkout
                </button>

                <a href="index.html#menu" class="continue-shopping">
                    Continue Shopping
                </a>

            </div>
        </div>
    `;

    cartPageContainer.innerHTML = cartHTML;
}

// Change quantity
function changeQuantity(foodId, change) {

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== foodId);
    }

    saveCart();
    displayCart();
}

// Remove item
function removeItem(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    saveCart();
    displayCart();
}

// Checkout placeholder
function checkout() {
    window.location.href = "checkout.html";
}

// Initial display
displayCart();