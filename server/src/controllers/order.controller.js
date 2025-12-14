const Order = require("../models/Order");
const Sweet = require("../models/Sweet");

/**
 * USER – Place Order
 * POST /api/orders
 */
const placeOrder = async (req, res) => {
    try {
        const { sweetId, quantity } = req.body;

        const sweet = await Sweet.findById(sweetId);
        if (!sweet) {
            return res.status(404).json({ message: "Sweet not found" });
        }

        if (sweet.quantity < quantity) {
            return res.status(400).json({ message: "Insufficient stock" });
        }

        const totalPrice = sweet.price * quantity;

        // reduce stock
        sweet.quantity -= quantity;
        await sweet.save();

        // create order
        const order = await Order.create({
            user: req.user.id,
            sweet: sweetId,
            quantity,
            totalPrice,
        });

        return res.status(201).json(order);
    } catch (error) {
        console.error("PLACE ORDER ERROR:", error);
        return res.status(500).json({
            message: "Order failed",
        });
    }
};

/**
 * ADMIN – Get all orders
 * GET /api/orders
 */
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("sweet", "name price");

        return res.status(200).json(orders);
    } catch (error) {
        console.error("GET ORDERS ERROR:", error);
        return res.status(500).json({
            message: "Something went wrong",
        });
    }
};

const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate("sweet", "name price")
            .sort({ createdAt: -1 });

        return res.status(200).json(orders);
    } catch (error) {
        console.error("GET MY ORDERS ERROR:", error);
        return res.status(500).json({
            message: "Failed to fetch orders",
        });
    }
};


module.exports = {
    placeOrder,
    getAllOrders,
    getMyOrders,
};
