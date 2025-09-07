const express = require("express");
const { protect } = require("../middlewares/authMiddlware");
const { addToCart, checkout,getCart } = require("../controllers/cartController");


const router = express.Router();

// Example protected routes
router.get("/", protect, getCart);

// router.post("/add/:productId", protect, (req, res) => {
//   res.json({ message: `Product ${req.params.productId} added to cart by ${req.user.name}` });
// });

router.post("/add",protect, addToCart);
router.post("/checkout",protect, checkout);


module.exports = router;
