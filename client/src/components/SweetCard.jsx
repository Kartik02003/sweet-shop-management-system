import { useState } from "react";
import { motion } from "framer-motion";
import { isAdmin } from "../services/auth";

const SweetCard = ({ sweet, onPurchase, onUpdate, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [price, setPrice] = useState(sweet.price);
    const [quantity, setQuantity] = useState(sweet.quantity);

    const handleSave = () => {
        onUpdate(sweet._id, {
            price: Number(price),
            quantity: Number(quantity),
        });
        setIsEditing(false);
    };

    // 📊 Aggregate purchases per user (Admin)
    const getAggregatedPurchases = () => {
        const map = {};

        if (!sweet.purchases) return [];

        sweet.purchases.forEach((p) => {
            if (!p.user) return;

            const userId = p.user._id;
            const userName = p.user.name;

            if (!map[userId]) {
                map[userId] = {
                    name: userName,
                    total: 0,
                };
            }

            map[userId].total += p.quantity;
        });

        return Object.values(map);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-800 rounded-xl p-5 shadow-lg flex flex-col justify-between"
        >
            {/* Sweet Info */}
            <div>
                <h3 className="text-xl font-semibold text-white">
                    {sweet.name}
                </h3>

                <p className="text-slate-400 text-sm">
                    Category: {sweet.category}
                </p>

                {!isEditing ? (
                    <div className="mt-3 space-y-1 text-slate-300 text-sm">
                        <p>💰 Price: ₹{sweet.price}</p>
                        <p>📦 Quantity: {sweet.quantity}</p>
                    </div>
                ) : (
                    <div className="mt-3 space-y-2">
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full px-3 py-2 rounded bg-slate-700 text-white outline-none"
                        />
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            className="w-full px-3 py-2 rounded bg-slate-700 text-white outline-none"
                        />
                    </div>
                )}

                {/* 🧾 Aggregated Purchase Summary (Admin Only) */}
                {isAdmin() && getAggregatedPurchases().length > 0 && (
                    <div className="mt-4 bg-slate-700 rounded-lg p-3 text-sm">
                        <p className="font-semibold text-white mb-2">
                            Purchased Summary:
                        </p>

                        {getAggregatedPurchases().map((p, index) => (
                            <p key={index} className="text-slate-300">
                                {p.name} → {p.total} item
                                {p.total > 1 ? "s" : ""}
                            </p>
                        ))}
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="mt-4 space-y-2">
                {/* 👤 USER – Purchase */}
                {!isAdmin() && (
                    <button
                        onClick={() => onPurchase(sweet)}
                        disabled={sweet.quantity === 0}
                        className={`w-full py-2 rounded-lg font-medium transition
                            ${sweet.quantity === 0
                                ? "bg-gray-600 cursor-not-allowed"
                                : "bg-pink-500 hover:bg-pink-600"
                            }
                        `}
                    >
                        {sweet.quantity === 0
                            ? "Out of Stock"
                            : "Purchase"}
                    </button>
                )}

                {/* 👑 ADMIN – Edit/Delete */}
                {isAdmin() && (
                    <>
                        {!isEditing ? (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition"
                            >
                                Edit
                            </button>
                        ) : (
                            <button
                                onClick={handleSave}
                                className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 transition"
                            >
                                Save
                            </button>
                        )}

                        <button
                            onClick={() => onDelete(sweet._id)}
                            className="w-full py-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>
        </motion.div>
    );
};

export default SweetCard;
