-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: cloudbite
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `cloudbite`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `cloudbite` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `cloudbite`;

--
-- Table structure for table `foods`
--

DROP TABLE IF EXISTS `foods`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `foods` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `category` varchar(50) DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=51 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `foods`
--

/*!40000 ALTER TABLE `foods` DISABLE KEYS */;
INSERT INTO `foods` VALUES (1,'Margherita Pizza','Pizza',249.00,'Classic pizza with tomato and mozzarella.','https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80'),(2,'Pepperoni Pizza','Pizza',299.00,'Loaded with cheese and pepperoni.','https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80'),(3,'Farmhouse Pizza','Pizza',279.00,'Capsicum, onions and mushrooms.','https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'),(4,'Cheese Burst Pizza','Pizza',329.00,'Extra cheesy pizza with cheese-filled crust.','https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=800&q=80'),(5,'BBQ Chicken Pizza','Pizza',349.00,'BBQ sauce, chicken and mozzarella.','https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=800&q=80'),(6,'Mexican Pizza','Pizza',299.00,'Spicy beans, jalapenos and fresh vegetables.','https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80'),(7,'Paneer Tikka Pizza','Pizza',319.00,'Tandoori paneer with peppers and onions.','https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=80'),(8,'Veggie Supreme','Pizza',289.00,'Loaded with fresh garden vegetables.','https://images.unsplash.com/photo-1548365328-9f547fb0953d?auto=format&fit=crop&w=800&q=80'),(9,'Classic Burger','Burger',149.00,'Juicy burger with fresh vegetables.','https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'),(10,'Cheese Burger','Burger',199.00,'Burger with melted cheese and lettuce.','https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=80'),(11,'Double Patty Burger','Burger',249.00,'Double patties with a soft toasted bun.','https://images.unsplash.com/photo- burger?auto=format&fit=crop&w=800&q=80'),(12,'Veggie Burger','Burger',169.00,'Crispy vegetable patty with fresh greens.','https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80'),(13,'Paneer Burger','Burger',199.00,'Spiced paneer patty with creamy sauce.','https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80'),(14,'Crispy Chicken Burger','Burger',229.00,'Crunchy chicken with fresh lettuce.','https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80'),(15,'Mushroom Burger','Burger',189.00,'Mushroom patty with savoury sauce.','https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80'),(16,'Spicy Burger','Burger',179.00,'Spicy patty with jalapenos and sauce.','https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'),(17,'Paneer Butter Masala','Indian',269.00,'Paneer in rich creamy tomato gravy.','https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80'),(18,'Dal Makhani','Indian',229.00,'Slow-cooked creamy black lentils.','https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'),(19,'Shahi Paneer','Indian',259.00,'Paneer in a rich royal creamy gravy.','https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80'),(20,'Chole Bhature','Indian',179.00,'Spicy chickpeas with fluffy bhature.','https://images.unsplash.com/photo-1626132647523-66f1f1b8b9d3?auto=format&fit=crop&w=800&q=80'),(21,'Veg Biryani','Indian',199.00,'Aromatic rice with spices and vegetables.','https://images.unsplash.com/photo-1563379091339-03246963d96a?auto=format&fit=crop&w=800&q=80'),(22,'Butter Chicken','Indian',299.00,'Chicken in a buttery tomato gravy.','https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80'),(23,'Masala Dosa','Indian',149.00,'Crispy dosa filled with potato masala.','https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80'),(24,'Palak Paneer','Indian',239.00,'Paneer cubes in fresh spinach gravy.','https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80'),(25,'Veg Fried Rice','Indian',179.00,'Rice tossed with vegetables and spices.','https://images.unsplash.com/photo-1603133872878-1c8c7a6b8b1e?auto=format&fit=crop&w=800&q=80'),(26,'Malai Kofta','Indian',269.00,'Soft koftas in creamy gravy.','https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80'),(27,'Cold Coffee','Drinks',129.00,'Chilled creamy coffee.','https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80'),(28,'Fresh Lemonade','Drinks',79.00,'Refreshing lemon drink with ice.','https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=80'),(29,'Strawberry Smoothie','Drinks',149.00,'Fresh strawberries blended into a smoothie.','https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80'),(30,'Mango Shake','Drinks',119.00,'Creamy mango milkshake.','https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=800&q=80'),(31,'Chocolate Shake','Drinks',139.00,'Rich chocolate milkshake.','https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80'),(32,'Orange Juice','Drinks',99.00,'Freshly squeezed orange juice.','https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80'),(33,'Iced Tea','Drinks',89.00,'Chilled lemon iced tea.','https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80'),(34,'Mint Mojito','Drinks',119.00,'Mint, lime and refreshing soda.','https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=80'),(35,'Chocolate Brownie','Dessert',119.00,'Rich chocolate brownie.','https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'),(36,'Chocolate Cake','Dessert',149.00,'Soft chocolate cake with creamy layers.','https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'),(37,'Vanilla Ice Cream','Dessert',89.00,'Classic creamy vanilla ice cream.','https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80'),(38,'Strawberry Cheesecake','Dessert',179.00,'Creamy cheesecake topped with strawberries.','https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80'),(39,'Chocolate Donut','Dessert',99.00,'Soft donut covered in chocolate.','https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80'),(40,'Waffles','Dessert',159.00,'Golden waffles with syrup.','https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80'),(41,'Cupcake','Dessert',89.00,'Soft cupcake topped with cream.','https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=80'),(42,'Gulab Jamun','Dessert',79.00,'Soft sweet dumplings in sugar syrup.','https://images.unsplash.com/photo-1666190092159-4c2d3e9f1e39?auto=format&fit=crop&w=800&q=80'),(43,'French Fries','Snacks',99.00,'Crispy golden potato fries.','https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80'),(44,'Garlic Bread','Snacks',129.00,'Toasted bread with garlic butter.','https://images.unsplash.com/photo-1619531040576-3e2d3d4d7b7b?auto=format&fit=crop&w=800&q=80'),(45,'Veg Sandwich','Snacks',119.00,'Fresh vegetable sandwich.','https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80'),(46,'Cheese Sandwich','Snacks',149.00,'Grilled sandwich with melted cheese.','https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=800&q=80'),(47,'Veg Momos','Snacks',129.00,'Steamed dumplings with spicy chutney.','https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=800&q=80'),(48,'Spring Rolls','Snacks',139.00,'Crispy rolls stuffed with vegetables.','https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'),(49,'Nachos','Snacks',149.00,'Crunchy nachos with cheese dip.','https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=800&q=80'),(50,'Onion Rings','Snacks',109.00,'Crispy golden onion rings.','https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80');
/*!40000 ALTER TABLE `foods` ENABLE KEYS */;

--
-- Table structure for table `order_items`
--

DROP TABLE IF EXISTS `order_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order_items` (
  `item_id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `food_id` int NOT NULL,
  `food_name` varchar(100) NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`item_id`),
  KEY `order_id` (`order_id`),
  KEY `food_id` (`food_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`order_id`),
  CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`food_id`) REFERENCES `foods` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order_items`
--

/*!40000 ALTER TABLE `order_items` DISABLE KEYS */;
INSERT INTO `order_items` VALUES (1,1,2,'Pepperoni Pizza',1,299.00),(2,2,2,'Pepperoni Pizza',1,299.00),(3,3,3,'Farmhouse Pizza',1,279.00),(4,4,1,'Margherita Pizza',1,249.00),(5,5,25,'Veg Fried Rice',1,179.00),(6,5,5,'BBQ Chicken Pizza',1,349.00);
/*!40000 ALTER TABLE `order_items` ENABLE KEYS */;

--
-- Table structure for table `orders`
--

DROP TABLE IF EXISTS `orders`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `orders` (
  `order_id` int NOT NULL AUTO_INCREMENT,
  `customer_name` varchar(100) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `address` text NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `order_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `orders`
--

/*!40000 ALTER TABLE `orders` DISABLE KEYS */;
INSERT INTO `orders` VALUES (1,'Apoorva','6386923432','iilm',339.00,'Cash on Delivery','2026-11-25 23:03:57'),(2,'Apoorva','6386923432','iilm',339.00,'Cash on Delivery','2026-11-25 23:08:02'),(3,'apoorva','6386923432','safsf',319.00,'Cash on Delivery','2026-11-25 23:09:28'),(4,'apoorva','6386923432','cfhgcc',289.00,'Cash on Delivery','2026-11-25 23:12:41'),(5,'purnima','9859839090','sdfkjsdf',568.00,'Cash on Delivery','2026-11-26 06:17:36');
/*!40000 ALTER TABLE `orders` ENABLE KEYS */;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-30 12:37:18
