const mongoose = require("mongoose");

/**
 * Purchase sub-schema
 * Stores who purchased and how many
 */
const purchaseSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 1,
        },
    },
    {
        timestamps: true,
    }
);

/**
 * Sweet schema
 */
const sweetSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        price: {
            type: Number,
            required: true,
            min: 0,
        },
        quantity: {
            type: Number,
            required: true,
            min: 0,
        },

        // 👇 NEW FIELD: Purchase history
        purchases: [purchaseSchema],
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Sweet", sweetSchema);
