const Sweet = require("../models/Sweet");

/**
 * Add new sweet
 * POST /api/sweets
 */
const addSweet = async (req, res) => {
    try {
        const { name, category, price, quantity } = req.body;

        const sweet = await Sweet.create({
            name,
            category,
            price,
            quantity,
        });

        return res.status(201).json(sweet);
    } catch (error) {
        console.error("ADD SWEET ERROR:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

/**
 * Get all sweets
 * GET /api/sweets
 */
const getAllSweets = async (req, res) => {
    try {
        const sweets = await Sweet.find().populate(
            "purchases.user",
            "name"
        );

        res.status(200).json(sweets);
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
};


/**
 * Purchase a sweet
 * POST /api/sweets/:id/purchase
 */
const purchaseSweet = async (req, res) => {
    try {
        const sweet = await Sweet.findById(req.params.id);
        if (!sweet) {
            return res.status(404).json({ message: "Sweet not found" });
        }

        if (sweet.quantity <= 0) {
            return res.status(400).json({ message: "Out of stock" });
        }

        // decrease quantity
        sweet.quantity -= 1;

        // 👇 log purchase
        sweet.purchases.push({
            user: req.user.id, // comes from auth middleware
            quantity: 1,
        });

        await sweet.save();

        return res.status(200).json({
            message: "Purchase successful",
            sweet,
        });
    } catch (error) {
        console.error("PURCHASE ERROR:", error);
        res.status(500).json({ message: "Something went wrong" });
    }
};


/**
 * Restock a sweet (Admin)
 * POST /api/sweets/:id/restock
 */
const restockSweet = async (req, res) => {
    try {
        const { quantity } = req.body;

        const sweet = await Sweet.findById(req.params.id);
        if (!sweet) {
            return res.status(404).json({ message: "Sweet not found" });
        }

        sweet.quantity += quantity;
        await sweet.save();

        return res.status(200).json({
            message: "Sweet restocked",
            sweet,
        });
    } catch (error) {
        console.error("RESTOCK ERROR:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

/**
 * Search & filter sweets
 * GET /api/sweets/search
 */
const searchSweets = async (req, res) => {
    try {
        const { name, category, minPrice, maxPrice } = req.query;

        const query = {};

        // Name search (case-insensitive)
        if (name) {
            query.name = { $regex: name, $options: "i" };
        }

        // Category filter
        if (category) {
            query.category = category;
        }

        // Price range filter
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const sweets = await Sweet.find(query);

        return res.status(200).json(sweets);
    } catch (error) {
        console.error("SEARCH SWEETS ERROR:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

/**
 * Update sweet (Admin)
 * PUT /api/sweets/:id
 */
const updateSweet = async (req, res) => {
    try {
        const sweet = await Sweet.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!sweet) {
            return res.status(404).json({ message: "Sweet not found" });
        }

        return res.status(200).json(sweet);
    } catch (error) {
        console.error("UPDATE SWEET ERROR:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};

/**
 * Delete sweet (Admin)
 * DELETE /api/sweets/:id
 */
const deleteSweet = async (req, res) => {
    try {
        const sweet = await Sweet.findByIdAndDelete(req.params.id);

        if (!sweet) {
            return res.status(404).json({ message: "Sweet not found" });
        }

        return res.status(200).json({
            message: "Sweet deleted successfully",
        });
    } catch (error) {
        console.error("DELETE SWEET ERROR:", error);
        return res.status(500).json({ message: "Something went wrong" });
    }
};


module.exports = {
    addSweet,
    getAllSweets,
    purchaseSweet,
    restockSweet,
    searchSweets,
    updateSweet,
    deleteSweet,
};
