import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getAllOrders } from "../services/orderService";

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await getAllOrders();
            setOrders(data);
            setError("");
        } catch (err) {
            setError("Failed to load orders");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-slate-800 rounded-2xl p-6 shadow-lg mt-10"
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                    📦 Orders
                </h2>
                <span className="text-sm text-slate-400">
                    Total Orders: {orders.length}
                </span>
            </div>

            {/* States */}
            {loading && (
                <p className="text-slate-400">Loading orders...</p>
            )}

            {error && (
                <p className="text-red-400">{error}</p>
            )}

            {!loading && !error && orders.length === 0 && (
                <p className="text-slate-400">
                    No orders placed yet
                </p>
            )}

            {/* Orders Table */}
            {!loading && !error && orders.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-slate-700">
                    <table className="w-full text-sm text-left">
                        <thead>
                            <tr className="bg-slate-700 text-slate-300">
                                <th className="py-3 px-4">User</th>
                                <th className="py-3 px-4">Email</th>
                                <th className="py-3 px-4">Sweet</th>
                                <th className="py-3 px-4">Qty</th>
                                <th className="py-3 px-4">Total</th>
                                <th className="py-3 px-4">Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr
                                    key={order._id}
                                    className="border-b border-slate-700 text-slate-300 hover:bg-slate-700/50 transition"
                                >
                                    <td className="py-3 px-4 font-medium">
                                        {order.user?.name}
                                    </td>
                                    <td className="py-3 px-4">
                                        {order.user?.email}
                                    </td>
                                    <td className="py-3 px-4">
                                        {order.sweet?.name}
                                    </td>
                                    <td className="py-3 px-4">
                                        {order.quantity}
                                    </td>
                                    <td className="py-3 px-4 font-semibold">
                                        ₹{order.totalPrice}
                                    </td>
                                    <td className="py-3 px-4 text-sm text-slate-400">
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </motion.div>
    );
};

export default AdminOrders;
