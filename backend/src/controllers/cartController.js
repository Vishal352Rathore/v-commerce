// src/controllers/cartController.js
const Cart = require("../models/Cart");
const Product = require("../models/Product");


const getCart = async (req, res) => {
  try {
    const cart = await Cart.find().populate("items.product");;
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
// Add product to cart
const addToCart = async (req, res) => {
  console.log("🚀 ~ addToCart ~ req:", req.user)
  const { productId, quantity } = req.body;
  const userId = req.user._id;

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (product.quantity < quantity) {
      return res.status(400).json({ message: "Not enough stock available" });
    }

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    // Check if product already in cart
    const itemIndex = cart.items.findIndex(item => item.product._id.equals(productId));
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: product, quantity });
    }
      console.log("🚀 ~ addToCart ~ cart:", cart,product.name)

    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Checkout (reduce product stock)
const checkout = async (req, res) => {
  const userId = req.user._id;

  try {
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Check stock and reduce
    for (let item of cart.items) {
      const product = await Product.findById(item.product._id);
      if (product.quantity < item.quantity) {
        return res.status(400).json({ message: `Not enough stock for ${product.name}` });
      }
      product.quantity -= item.quantity;
      await product.save();
    }

    // Clear cart after checkout
    cart.items = [];
    await cart.save();

    res.json({ message: "Checkout successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { addToCart, checkout ,getCart};
