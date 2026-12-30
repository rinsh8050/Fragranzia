const express = require("express");
const checkAuth = require("../middleware/authMiddleware");

const {
  createOrder,
  getOrders,
  getAllOrders,
  getSingleOrder,
  updateOrderItemStatus,
  cancelOrderItem,
  returnOrderItem,
  verifyPayment,
  cancelUnpaidOrder
} = require("../Controllers/orderController");

const router = express.Router();

// USER
router.post("/", checkAuth, createOrder);

// USER'S ORDERS
router.get("/my-orders", checkAuth, getOrders);

// ADMIN - ALL ORDERS
router.get("/", getAllOrders);

// ADMIN - ONE ORDER
router.get("/:id", getSingleOrder);

// ADMIN - UPDATE STATUS
router.put(
  "/:orderId/items/:itemId/status",
  updateOrderItemStatus
);

// USER - CANCEL ORDER ITEM
router.put(
  "/:orderId/items/:itemId/cancel",
  checkAuth,
  cancelOrderItem
);

// USER - RETURN ORDER ITEM
router.put(
  "/:orderId/items/:itemId/return",
  checkAuth,
  returnOrderItem
);

router.post("/verify-payment", checkAuth, verifyPayment);
router.post("/cancel-unpaid", checkAuth, cancelUnpaidOrder);
module.exports = router;