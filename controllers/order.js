const Order = require("../models/orderModel");

module.exports = {
  createOrder: async (req, res, next) => {
    try {
      const order = await Order.create(req.body);
      res.status(201).json(order);
    } catch (error) {
      next(error);
    }
  },
  getOrders: async (req, res, next) => {
    try {
      const orders = await Order.find()
        .populate("user", "name email")
        .populate("products.product", "name price");

      res.json(orders);
    } catch (error) {
      next(error);
    }
  },
  getOrder: async (req, res) => {
    try {
      const orders = await Order.find({ user: req.user._id });
      res.status(200).json(orders);
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  },
};
