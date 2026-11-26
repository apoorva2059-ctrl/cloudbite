
// Get saved cart items
let cart = JSON.parse(localStorage.getItem("cloudBiteCart")) || [];

const checkoutForm = document.getElementById("checkoutForm");

// Handle form submission
checkoutForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Check whether cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty!");
        window.location.href = "index.html";
        return;
    }

    // Get customer details
    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("phone").value;
    const address = document.getElementById("address").value;
    const payment = document.getElementById("payment").value;

    // Calculate subtotal
    const subtotal = cart.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity), 0
    );

    const deliveryFee = 40;

    // Prepare order data for Flask API
    const orderData = {
        customer_name: name,
        phone: phone,
        address: address,
        payment_method: payment,
        items: cart.map(item => ({
            food_id: Number(item.id),
            quantity: Number(item.quantity)
        }))
    };

    try {

        // Send order to Flask backend
        const response = await fetch("http://127.0.0.1:5000/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Order could not be placed");
        }

        // Create order object for success page
        const order = {
            orderId: result.order_id,
            customerName: name,
            phone: phone,
            address: address,
            paymentMethod: payment,
            items: cart,
            subtotal: subtotal,
            deliveryFee: deliveryFee,
            total: Number(result.total_amount),
            orderDate: new Date().toLocaleString()
        };

        // Save order for success page
        localStorage.setItem(
            "cloudBiteLastOrder",
            JSON.stringify(order)
        );

        // Clear shopping cart only after successful database save
        localStorage.removeItem("cloudBiteCart");

        // Redirect to success page
        window.location.href = "order-success.html";

    } catch (error) {

        console.error("Order Error:", error);

        alert("Order failed: " + error.message);

    }

});
