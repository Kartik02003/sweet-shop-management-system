import { useState } from "react";
import { motion } from "framer-motion";

const AddSweetForm = ({ onAdd }) => {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("Chocolate");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await onAdd({
                name,
                category,
                price: Number(price),
                quantity: Number(quantity),
            });

            // Reset form
            setName("");
            setCategory("Chocolate");
            setPrice("");
            setQuantity("");
        } catch (err) {
            setError("Failed to add sweet");
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-slate-800 rounded-xl p-6 shadow-lg mb-8"
        >
            <h2 className="text-xl font-semibold text-white mb-4">
                Add New Sweet 🍬
            </h2>

            {error && (
                <p className="text-red-400 text-sm mb-3">{error}</p>
            )}

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-4 gap-4"
            >
                {/* Name */}
                <input
                    type="text"
                    placeholder="Sweet name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
                />

                {/* Category (SELECT) */}
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
                >
                    <option value="Chocolate">Chocolate</option>
                    <option value="Candy">Candy</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Indian Sweet">Indian Sweet</option>
                </select>

                {/* Price */}
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                    className="px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
                />

                {/* Quantity */}
                <input
                    type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                    className="px-4 py-2 rounded-lg bg-slate-700 text-white outline-none"
                />

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="md:col-span-4 py-2 bg-pink-500 hover:bg-pink-600 rounded-lg font-semibold transition"
                >
                    {loading ? "Adding..." : "Add Sweet"}
                </button>
            </form>
        </motion.div>
    );
};

export default AddSweetForm;
