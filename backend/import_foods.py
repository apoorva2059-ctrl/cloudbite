
import re
from pathlib import Path
import mysql.connector
from getpass import getpass

# Read the original backup JavaScript file
file_path = Path(__file__).parent.parent / "frontend" / "js" / "script-backup.js"
content = file_path.read_text(encoding="utf-8")

# Extract all 50 food records
pattern = re.compile(
    r'\{\s*id:\s*(\d+),\s*name:\s*"([^"]+)",\s*category:\s*"([^"]+)",'
    r'\s*price:\s*(\d+),\s*description:\s*"([^"]+)",'
    r'\s*image:\s*"([^"]+)"\s*\}',
    re.DOTALL
)

foods = pattern.findall(content)

print("Products found:", len(foods))

if len(foods) != 50:
    print("Expected 50 products. Import stopped.")
    exit()

password = getpass("Enter your MySQL root password: ")

db = mysql.connector.connect(
    host="127.0.0.1",
    user="root",
    password=password,
    database="cloudbite",
    port=3308
)

cursor = db.cursor()

# Replace the five sample records with all 50 original records
cursor.execute("DELETE FROM foods")

query = """
INSERT INTO foods (id, name, category, price, description, image)
VALUES (%s, %s, %s, %s, %s, %s)
"""

cursor.executemany(query, foods)

db.commit()

print("Successfully imported", cursor.rowcount, "food items!")

cursor.close()
db.close()
