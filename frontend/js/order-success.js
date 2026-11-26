
const order = JSON.parse(localStorage.getItem("cloudBiteLastOrder"));

const container = document.getElementById("orderSuccessContainer");

if (!order) {

    container.innerHTML = `
        <div class="order-success-box">
            <h2>No order found!</h2>
            <p>Please place an order first.</p>
            <a href="index.html" class="hero-btn">Go to Home</a>
        </div>
    `;

} else {

    let itemsHTML = "";

    order.items.forEach(item => {
        itemsHTML += `
            <div class="success-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
    });

    container.innerHTML = `
        <div class="order-success-box">

            <div class="success-icon">✓</div>

            <h1>Order Placed Successfully!</h1>

            <p class="success-message">
                Thank you, ${order.customerName}!
                Your order has been confirmed.
            </p>

            <div class="success-order-details">

                <h2>Order Summary</h2>

                ${itemsHTML}

                <div class="success-item">
                    <span>Subtotal</span>
                    <span>₹${order.subtotal}</span>
                </div>

                <div class="success-item">
                    <span>Delivery Fee</span>
                    <span>₹${order.deliveryFee}</span>
                </div>

                <div class="success-item success-total">
                    <span>Total Amount</span>
                    <span>₹${order.total}</span>
                </div>

            </div>

            <div class="customer-details">
                <h3>Delivery Details</h3>
                <p><strong>Name:</strong> ${order.customerName}</p>
                <p><strong>Phone:</strong> ${order.phone}</p>
                <p><strong>Address:</strong> ${order.address}</p>
                <p><strong>Payment:</strong> ${order.paymentMethod}</p>
            </div>

            <p class="order-date">
                <strong>Order Date:</strong> ${order.orderDate}
            </p>

            <a href="index.html" class="hero-btn">
                Continue Shopping
            </a>

        </div>
    `;
}
