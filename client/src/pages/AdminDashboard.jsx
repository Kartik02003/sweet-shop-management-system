import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { logout, getUser } from "../services/auth";
import { getAdminDashboardStats } from "../services/adminService";
import {
    getAllSweets,
    addSweet,
    updateSweet,
    deleteSweet,
} from "../services/sweetService";

import AddSweetForm from "../components/AddSweetForm";
import SweetCard from "../components/SweetCard";
import AdminOrders from "../components/AdminOrders";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const user = getUser();

    const [stats, setStats] = useState(null);
    const [sweets, setSweets] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [maxPrice, setMaxPrice] = useState("");

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const fetchSweets = async () => {
        try {
            const data = await getAllSweets();
            setSweets(data);
        } catch {
            console.error("Failed to load sweets");
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        const data = await getAdminDashboardStats();
        setStats(data);
    };

    useEffect(() => {
        fetchSweets();
        fetchStats();
    }, []);

    const handleAddSweet = async (data) => {
        await addSweet(data);
        fetchSweets();
    };

    const handleUpdateSweet = async (id, data) => {
        await updateSweet(id, data);
        fetchSweets();
    };

    const handleDeleteSweet = async (id) => {
        if (window.confirm("Delete this sweet?")) {
            await deleteSweet(id);
            fetchSweets();
        }
    };

    const filteredSweets = sweets.filter((sweet) => {
        return (
            sweet.name.toLowerCase().includes(search.toLowerCase()) &&
            (category === "all" || sweet.category === category) &&
            (maxPrice === "" || sweet.price <= Number(maxPrice))
        );
    });

    return (
        <div className="min-h-screen bg-slate-900 text-white p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-7xl mx-auto"
            >
                {/* Header */}
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold">
                            Welcome, {user?.name} 👋
                        </h1>
                        <p className="text-slate-400">
                            Admin Dashboard
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-red-500 px-4 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>

                {/* Income Cards */}
                {stats && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-slate-800 p-6 rounded-xl">
                            <p className="text-slate-400 text-sm">
                                Today’s Income
                            </p>
                            <h2 className="text-3xl font-bold text-green-400">
                                ₹{stats.todayIncome}
                            </h2>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-xl">
                            <p className="text-slate-400 text-sm">
                                This Month’s Income
                            </p>
                            <h2 className="text-3xl font-bold text-blue-400">
                                ₹{stats.monthIncome}
                            </h2>
                        </div>
                    </div>
                )}

                {/* Top Sweets */}
                {stats && (
                    <div className="bg-slate-800 rounded-xl p-6 mb-12">
                        <h2 className="text-xl font-semibold mb-4">
                            🔥 Most Purchased Sweets Today
                        </h2>

                        {stats.topSweetsToday.length === 0 ? (
                            <p className="text-slate-400">No sales today</p>
                        ) : (
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-slate-400 border-b border-slate-700">
                                        <th>Sweet</th>
                                        <th>Quantity</th>
                                        <th>Revenue</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.topSweetsToday.map((item, i) => (
                                        <tr key={i} className="border-b border-slate-700">
                                            <td>{item.sweetName}</td>
                                            <td>{item.totalQuantity}</td>
                                            <td className="text-green-400">
                                                ₹{item.totalRevenue}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}

                {/* Orders */}
                <AdminOrders />

                <div className="mt-12">
                    <AddSweetForm onAdd={handleAddSweet} />
                </div>

                {/* Search */}
                <div className="bg-slate-800 rounded-xl p-6 mt-12 mb-12 grid grid-cols-4 gap-4">
                    <input
                        placeholder="Search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-slate-700 p-2 rounded"
                    />
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="bg-slate-700 p-2 rounded"
                    >
                        <option value="all">All</option>
                        <option value="Chocolate">Chocolate</option>
                        <option value="Candy">Candy</option>
                        <option value="Dessert">Dessert</option>
                        <option value="Indian Sweet">Indian Sweet</option>
                    </select>
                    <input
                        type="number"
                        placeholder="Max price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="bg-slate-700 p-2 rounded"
                    />
                    <button
                        onClick={() => {
                            setSearch("");
                            setCategory("all");
                            setMaxPrice("");
                        }}
                        className="bg-pink-500 rounded"
                    >
                        Clear
                    </button>
                </div>

                {/* Sweets */}
                <h2 className="text-2xl font-bold mb-4">
                    🍬 Available Sweets
                </h2>

                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <div className="grid grid-cols-3 gap-6">
                        {filteredSweets.map((sweet) => (
                            <SweetCard
                                key={sweet._id}
                                sweet={sweet}
                                onUpdate={handleUpdateSweet}
                                onDelete={handleDeleteSweet}
                            />
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default AdminDashboard;
