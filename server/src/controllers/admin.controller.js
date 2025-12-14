const Order = require("../models/Order");

// 📊 Admin Dashboard Stats
const getDashboardStats = async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const monthStart = new Date(
            today.getFullYear(),
            today.getMonth(),
            1
        );

        // 💰 Today's income
        const todayIncomeAgg = await Order.aggregate([
            { $match: { createdAt: { $gte: today } } },
            { $group: { _id: null, total: { $sum: "$totalPrice" } } },
        ]);

        const todayIncome = todayIncomeAgg[0]?.total || 0;

        // 💰 This month's income
        const monthIncomeAgg = await Order.aggregate([
            { $match: { createdAt: { $gte: monthStart } } },
            { $group: { _id: null, total: { $sum: "$totalPrice" } } },
        ]);

        const monthIncome = monthIncomeAgg[0]?.total || 0;

        // 🍬 Most purchased sweets today
        const topSweetsToday = await Order.aggregate([
            { $match: { createdAt: { $gte: today } } },
            {
                $group: {
                    _id: "$sweet",
                    totalQuantity: { $sum: "$quantity" },
                    totalRevenue: { $sum: "$totalPrice" },
                },
            },
            { $sort: { totalQuantity: -1 } },
            { $limit: 10 },
            {
                $lookup: {
                    from: "sweets",
                    localField: "_id",
                    foreignField: "_id",
                    as: "sweet",
                },
            },
            { $unwind: "$sweet" },
            {
                $project: {
                    _id: 0,
                    sweetName: "$sweet.name",
                    totalQuantity: 1,
                    totalRevenue: 1,
                },
            },
        ]);

        res.status(200).json({
            todayIncome,
            monthIncome,
            topSweetsToday,
        });
    } catch (error) {
        console.error("ADMIN DASHBOARD ERROR:", error);
        res.status(500).json({ message: "Failed to load dashboard stats" });
    }
};

module.exports = { getDashboardStats };
