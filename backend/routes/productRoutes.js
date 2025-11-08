import express from "express";
const router = express.Router();

// Mock product list
const products = [
  { id: 1, name: "Wireless Headphones", price: 1500 },
  { id: 2, name: "Bluetooth Speaker", price: 1200 },
  { id: 3, name: "Smart Watch", price: 2500 },
  { id: 4, name: "Phone Case", price: 300 },
  { id: 5, name: "Power Bank", price: 800 },
];

// Get all products
router.get("/", (req, res) => {
  res.json(products);
});

export default router;
