import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getMyOrders } from "../services/orderService";

const UserOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getMyOrders();
                setOrders(data);
            } catch (err) {
                setError("Failed to load your orders");
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-slate-800 rounded-2xl p-6 shadow-lg mb-10"
        >
            <h2 className="text-lg font-semibold text-white mb-4">
                🧾 My Orders
            </h2>

            {loading && (
                <p className="text-slate-400">Loading orders...</p>
            )}

            {error && (
                <p className="text-red-400">{error}</p>
            )}

            {!loading && !error && orders.length === 0 && (
                <p className="text-slate-400">
                    You haven’t placed any orders yet.
                </p>
            )}

            {!loading && !error && orders.length > 0 && (
                <div className="space-y-3">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="bg-slate-700 rounded-lg p-4 flex justify-between items-center"
                        >
                            <div>
                                <p className="text-white font-medium">
                                    {order.sweet?.name}
                                </p>
                                <p className="text-sm text-slate-400">
                                    Quantity: {order.quantity}
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-white font-semibold">
                                    ₹{order.totalPrice}
                                </p>
                                <p className="text-xs text-slate-400">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default UserOrders;
