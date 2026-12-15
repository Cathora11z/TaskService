
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const providerRoutes = require("./routes/providerRoutes");
const adminRoutes = require("./routes/adminRoutes");

console.log("USER ROUTES:", typeof userRoutes);
console.log("SERVICE ROUTES:", typeof serviceRoutes);
console.log("BOOKING ROUTES:", typeof bookingRoutes);
console.log("PROVIDER ROUTES:", typeof providerRoutes);

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// API ROUTES
app.use("/api/users", userRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/providers", providerRoutes);
app.use("/api/admin", adminRoutes);

// TEST ROUTE
app.get("/", (req, res) => {
    res.send("TaskService Backend is running successfully!");
});

// DATABASE CONNECTION CHECK
db.query("SELECT 1", (err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("Database connected successfully!");
    }
});

// SERVER PORT
const PORT = process.env.PORT || 5000;

// START SERVER
app.listen(PORT, () => {
    console.log(`TaskService server running on port ${PORT}`);
});
