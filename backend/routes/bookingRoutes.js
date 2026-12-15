const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createBooking,
    getCustomerBookings,
    getProviderBookings
} = require("../controllers/bookingController");

// Create booking
router.post("/", authMiddleware, createBooking);

// Customer booking history
router.get("/my-bookings", authMiddleware, getCustomerBookings);

// Provider booking requests
router.get("/provider-bookings", authMiddleware, getProviderBookings);

module.exports = router;