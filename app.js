const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const menu = [
  { id: 1, name: "Margherita Pizza", category: "Pizza", price: 299, rating: 4.8 },
  { id: 2, name: "Spicy Chicken Burger", category: "Burger", price: 199, rating: 4.6 },
  { id: 3, name: "Paneer Biryani", category: "Biryani", price: 249, rating: 4.7 },
  { id: 4, name: "Chocolate Brownie", category: "Dessert", price: 149, rating: 4.5 }
];

const orders = [
  { orderId: 101, customer: "Aarav", item: "Margherita Pizza", status: "Preparing" },
  { orderId: 102, customer: "Meera", item: "Paneer Biryani", status: "Delivered" }
];

const customers = [
  { id: 1, name: "Aarav", city: "Hyderabad" },
  { id: 2, name: "Meera", city: "Bangalore" },
  { id: 3, name: "Rohan", city: "Pune" }
];

app.get("/health", (req, res) => {
  res.json({ status: "online", service: "Restaurant Ordering API" });
});

app.get("/menu", (req, res) => {
  res.json(menu);
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.listen(PORT, () => {
  console.log(`Restaurant API running on port ${PORT}`);
});
