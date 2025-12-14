const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const {
    placeOrder,
    getAllOrders,
    getMyOrders,
} = require("../controllers/order.controller");

// USER – place order
router.post("/", authMiddleware, placeOrder);

// USER – get own orders
router.get("/my", authMiddleware, getMyOrders);

// ADMIN – get all orders
router.get("/", authMiddleware, adminMiddleware, getAllOrders);

module.exports = router;
