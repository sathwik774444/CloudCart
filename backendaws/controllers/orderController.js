const Order = require("../models/order");

exports.createOrder = async (req, res) => {
  try {
    const { products, total } = req.body;
    const order = await Order.create({
      user: req.user.id,
      products,
      total
    });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("products.product");
  res.json(orders);
};
