import express from "express";
const router = express.Router();

// In-memory cart
let cart = [];

// ➕ Add to cart
router.post("/", (req, res) => {
  const { productId, name, price, qty } = req.body;
  const item = cart.find((i) => i.productId === productId);
  if (item) {
    item.qty += qty;
  } else {
    cart.push({ productId, name, price, qty });
  }
  res.json(cart);
});

// ❌ Remove from cart
router.delete("/:productId", (req, res) => {
  const { productId } = req.params;
  cart = cart.filter((item) => item.productId !== productId);
  res.json(cart);
});

// 🛒 Get cart
router.get("/", (req, res) => {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  res.json({ cart, total });
});

// ✅ Checkout (mock)
router.post("/checkout", (req, res) => {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const receipt = {
    total,
    timestamp: new Date().toISOString(),
  };
  cart = [];
  res.json(receipt);
});

export default router;
