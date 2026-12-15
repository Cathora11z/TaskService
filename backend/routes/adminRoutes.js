const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getAdminDashboardStats
} = require("../controllers/adminController");

// ADMIN-ONLY DASHBOARD
router.get(
    "/dashboard",
    authMiddleware,
    roleMiddleware("admin"),
    getAdminDashboardStats
);

module.exports = router;