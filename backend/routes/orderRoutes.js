import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// POST /api/orders - save new order
router.post("/", async (req, res) => {
  try {
    const { name, email, items, total } = req.body;
    const order = new Order({ name, email, items, total });
    await order.save();
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error placing order" });
  }
});

// GET /api/orders - get all orders (optional)
router.get("/", async (req, res) => {
  const orders = await Order.find().sort({ date: -1 });
  res.json(orders);
});

export default router;
