// backend/models/CartItem.js
const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  qty: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('CartItem', CartItemSchema);
