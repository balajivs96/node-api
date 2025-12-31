const express = require("express");
const { createOrder, getOrders, getOrder } = require("../../controllers/order");

const router = express.Router();
const { protect } = require("../middleware/auth");

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", protect, getOrder);
module.exports = router;
