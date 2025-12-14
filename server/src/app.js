require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const protectedRoutes = require("./routes/protected.routes");
const sweetRoutes = require("./routes/sweet.routes");
const orderRoutes = require("./routes/order.routes");
const adminRoutes = require("./routes/admin.routes");


const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/sweets", sweetRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);


// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "OK", message: "Server is running" });
});

module.exports = app;
