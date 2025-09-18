// const express = require("express");
// const { getProducts, createProduct } = require("../controllers/productController");
// const { protect } = require("../middleware/authMiddleware");
// const router = express.Router();

// router.get("/", getProducts);
// router.post("/", protect, createProduct); // only logged-in users can add products

// module.exports = router;
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
