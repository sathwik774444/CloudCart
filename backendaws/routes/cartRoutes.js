const express = require("express");
const { getCart } = require('../controllers/cartController');
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/add", protect, getCart);

module.exports = router;
