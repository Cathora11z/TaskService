const db = require("../config/db");

// CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const customer_id = req.user.id;

        const {
            provider_id,
            service_id,
            booking_date,
            booking_time,
            location,
            city,
            state,
            notes
        } = req.body;

        // Validate required fields
        if (
            !provider_id ||
            !service_id ||
            !booking_date ||
            !booking_time ||
            !location
        ) {
            return res.status(400).json({
                message: "Please provide all required booking details."
            });
        }

        // Confirm service exists and belongs to provider
        const [services] = await db.promise().query(
            `SELECT id, provider_id
             FROM services
             WHERE id = ?
             AND provider_id = ?
             AND is_available = 1`,
            [service_id, provider_id]
        );

        if (services.length === 0) {
            return res.status(404).json({
                message: "The selected service is unavailable or does not belong to this provider."
            });
        }

        // Save booking
        const [result] = await db.promise().query(
            `INSERT INTO bookings (
                customer_id,
                provider_id,
                service_id,
                booking_date,
                booking_time,
                location,
                city,
                state,
                notes
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                customer_id,
                provider_id,
                service_id,
                booking_date,
                booking_time,
                location,
                city || null,
                state || null,
                notes || null
            ]
        );

        res.status(201).json({
            message: "Booking created successfully!",
            bookingId: result.insertId
        });

    } catch (error) {
        console.error("Booking error:", error);

        res.status(500).json({
            message: "Unable to create booking.",
            error: error.message
        });
    }
};


// GET CUSTOMER BOOKINGS
const getCustomerBookings = async (req, res) => {
    try {
        const customer_id = req.user.id;

        const [bookings] = await db.promise().query(
            `SELECT *
             FROM bookings
             WHERE customer_id = ?
             ORDER BY booking_date DESC`,
            [customer_id]
        );

        res.status(200).json(bookings);

    } catch (error) {
        console.error("Customer bookings error:", error);

        res.status(500).json({
            message: "Unable to retrieve bookings."
        });
    }
};


// GET PROVIDER BOOKINGS
const getProviderBookings = async (req, res) => {
    try {
        const provider_id = req.user.id;

        const [bookings] = await db.promise().query(
            `SELECT *
             FROM bookings
             WHERE provider_id = ?
             ORDER BY booking_date DESC`,
            [provider_id]
        );

        res.status(200).json(bookings);

    } catch (error) {
        console.error("Provider bookings error:", error);

        res.status(500).json({
            message: "Unable to retrieve provider bookings."
        });
    }
};


module.exports = {
    createBooking,
    getCustomerBookings,
    getProviderBookings
};