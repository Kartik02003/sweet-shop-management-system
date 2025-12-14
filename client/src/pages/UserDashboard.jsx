import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { logout, getUser } from "../services/auth";
import { getAllSweets } from "../services/sweetService";
import { placeOrder } from "../services/orderService";

import SweetCard from "../components/SweetCard";
import PurchaseModal from "../components/PurchaseModal";
import UserOrders from "../components/UserOrders";

const UserDashboard = () => {
    const navigate = useNavigate();
    const user = getUser();


    const [sweets, setSweets] = useState([]);
    const [selectedSweet, setSelectedSweet] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [maxPrice, setMaxPrice] = useState("");

    const fetchSweets = async () => {
        const data = await getAllSweets();
        setSweets(data);
    };

    useEffect(() => {
        fetchSweets();
    }, []);

    const filteredSweets = useMemo(() => {
        return sweets.filter((sweet) => {
            const s = sweet.name.toLowerCase().includes(search.toLowerCase());
            const c = category === "all" || sweet.category === category;
            const p = maxPrice === "" || sweet.price <= Number(maxPrice);
            return s && c && p;
        });
    }, [sweets, search, category, maxPrice]);

    return (
        <div className="min-h-screen bg-slate-900 text-white p-6">
            <motion.div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Welcome, {user?.name} 👋
                        </h1>
                        <p className="text-slate-400 text-sm mt-1">
                            Ready to order something sweet?
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            logout();
                            navigate("/login");
                        }}
                        className="bg-red-500 px-4 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                </div>

                {/* Menu Heading */}
                <div className="flex items-center justify-between mb-6 mt-12">
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            🍽️ Menu
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">
                            Browse sweets and place your order
                        </p>
                    </div>

                    <span className="text-sm text-slate-400">
                        Items: {filteredSweets.length}
                    </span>
                </div>


                {/* Search */}
                <div className="bg-slate-800 rounded-2xl p-6 mb-8 mt-10">
                    <h2 className="text-lg font-semibold mb-4">
                        🔍 Search Sweets
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <input
                            placeholder="Search"
                            className="bg-slate-700 p-2 rounded"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            className="bg-slate-700 p-2 rounded"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="all">All Categories</option>
                            <option value="Chocolate">Chocolate</option>
                            <option value="Candy">Candy</option>
                            <option value="Dessert">Dessert</option>
                            <option value="Indian Sweet">Indian Sweet</option>
                        </select>

                        <input
                            type="number"
                            placeholder="Max price"
                            className="bg-slate-700 p-2 rounded"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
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
                </div>

                {/* Sweets */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {filteredSweets.map((sweet) => (
                        <SweetCard
                            key={sweet._id}
                            sweet={sweet}
                            onPurchase={setSelectedSweet}
                        />
                    ))}
                </div>

                {/* User Orders */}
                <UserOrders />



                {/* Purchase Modal */}
                {selectedSweet && (
                    <PurchaseModal
                        sweet={selectedSweet}
                        onConfirm={async (qty) => {
                            await placeOrder(selectedSweet._id, qty);
                            setSelectedSweet(null);
                            fetchSweets();
                        }}
                        onClose={() => setSelectedSweet(null)}
                    />
                )}
            </motion.div>
        </div>
    );
};

export default UserDashboard;
