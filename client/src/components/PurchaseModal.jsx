import { useState } from "react";
import { motion } from "framer-motion";

const PurchaseModal = ({ sweet, onConfirm, onClose }) => {
    const [quantity, setQuantity] = useState(1);

    const totalPrice = quantity * sweet.price;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="bg-slate-800 rounded-xl p-6 w-80 text-white"
            >
                <h3 className="text-xl font-semibold mb-2">
                    Buy {sweet.name}
                </h3>

                <p className="text-slate-400 text-sm mb-4">
                    Price per item: ₹{sweet.price}
                </p>

                {/* Quantity */}
                <input
                    type="number"
                    min="1"
                    max={sweet.quantity}
                    value={quantity}
                    onChange={(e) =>
                        setQuantity(Number(e.target.value))
                    }
                    className="w-full px-3 py-2 rounded bg-slate-700 text-white outline-none"
                />

                {/* Total */}
                <p className="mt-3 text-lg font-medium">
                    Total: ₹{totalPrice}
                </p>

                {/* Actions */}
                <div className="mt-5 flex gap-3">
                    <button
                        onClick={() => onConfirm(quantity)}
                        className="flex-1 bg-pink-500 hover:bg-pink-600 rounded-lg py-2 transition"
                    >
                        Confirm
                    </button>

                    <button
                        onClick={onClose}
                        className="flex-1 bg-gray-600 hover:bg-gray-700 rounded-lg py-2 transition"
                    >
                        Cancel
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default PurchaseModal;
