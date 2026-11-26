from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

# Connect Flask with MySQL
def get_db_connection():
    return mysql.connector.connect(
        host="host.docker.internal",
        user="root",
        password="apoorva@25",
        database="cloudbite",
        port=3308
    )

# Homepage
@app.route("/")
def home():
    return "CloudBite Backend is running!"

# Test MySQL connection
@app.route("/test")
def test():
    try:
        db = get_db_connection()
        db.close()
        return "MySQL Database Connected Successfully!"
    except Exception as e:
        return f"Database connection failed: {str(e)}"

# API to get all food items
@app.route("/api/foods", methods=["GET"])
def get_foods():
    try:
        db = get_db_connection()
        cursor = db.cursor(dictionary=True)

        cursor.execute("SELECT * FROM foods")
        foods = cursor.fetchall()

        cursor.close()
        db.close()

        return jsonify(foods)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/orders", methods=["POST"])
def place_order():
    data = request.get_json()

    try:
        customer_name = data["customer_name"]
        phone = data["phone"]
        address = data["address"]
        payment_method = data["payment_method"]
        items = data["items"]

        if not items:
            return jsonify({"error": "Cart is empty"}), 400

        db = get_db_connection()
        cursor = db.cursor(dictionary=True)

        total_amount = 40

        for item in items:
            cursor.execute(
                "SELECT id, name, price FROM foods WHERE id = %s",
                (item["food_id"],)
            )
            food = cursor.fetchone()

            if not food:
                db.rollback()
                return jsonify({"error": "Invalid food item"}), 400

            quantity = int(item["quantity"])

            if quantity <= 0:
                db.rollback()
                return jsonify({"error": "Invalid quantity"}), 400

            total_amount += float(food["price"]) * quantity

        cursor.execute(
            """INSERT INTO orders
            (customer_name, phone, address, total_amount, payment_method)
            VALUES (%s, %s, %s, %s, %s)""",
            (customer_name, phone, address, total_amount, payment_method)
        )

        order_id = cursor.lastrowid

        for item in items:
            cursor.execute(
                "SELECT id, name, price FROM foods WHERE id = %s",
                (item["food_id"],)
            )
            food = cursor.fetchone()

            cursor.execute(
                """INSERT INTO order_items
                (order_id, food_id, food_name, quantity, price)
                VALUES (%s, %s, %s, %s, %s)""",
                (order_id, food["id"], food["name"],
                 int(item["quantity"]), food["price"])
            )

        db.commit()

        cursor.close()
        db.close()

        return jsonify({
            "message": "Order placed successfully!",
            "order_id": order_id,
            "total_amount": total_amount
        }), 201

    except Exception as e:
        if "db" in locals() and db.is_connected():
            db.rollback()
            db.close()

        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
