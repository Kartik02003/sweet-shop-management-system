const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const {
    addSweet,
    getAllSweets,
    purchaseSweet,
    restockSweet,
    searchSweets,
    updateSweet,
    deleteSweet,
} = require("../controllers/sweet.controller");

// Search
router.get("/search", authMiddleware, searchSweets);

// Basic
router.post("/", authMiddleware, addSweet);
router.get("/", authMiddleware, getAllSweets);

// Purchase
router.post("/:id/purchase", authMiddleware, purchaseSweet);

// Admin only
router.post("/:id/restock", authMiddleware, adminMiddleware, restockSweet);
router.put("/:id", authMiddleware, adminMiddleware, updateSweet);
router.delete("/:id", authMiddleware, adminMiddleware, deleteSweet);

module.exports = router;
