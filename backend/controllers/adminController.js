const db = require("../config/db");

// GET ADMIN DASHBOARD STATISTICS
const getAdminDashboardStats = async (req, res) => {
    try {
        const [
            [userStats],
            [serviceStats],
            [bookingStats],
            [reviewStats]
        ] = await Promise.all([

            // CUSTOMERS AND PROVIDERS
            db.promise().query(`
                SELECT
                    COUNT(*) AS total_users,
                    SUM(role = 'customer') AS total_customers,
                    SUM(role = 'provider') AS total_providers
                FROM users
            `),

            // SERVICES
            db.promise().query(`
                SELECT COUNT(*) AS total_services
                FROM services
            `),

            // BOOKINGS
            db.promise().query(`
                SELECT COUNT(*) AS total_bookings
                FROM bookings
            `),

            // REVIEWS
            db.promise().query(`
                SELECT COUNT(*) AS total_reviews
                FROM reviews
            `)
        ]);

        return res.status(200).json({
            message: "Admin dashboard statistics retrieved successfully.",
            statistics: {
                total_users: Number(userStats[0].total_users || 0),
                total_customers: Number(userStats[0].total_customers || 0),
                total_providers: Number(userStats[0].total_providers || 0),
                total_services: Number(serviceStats[0].total_services || 0),
                total_bookings: Number(bookingStats[0].total_bookings || 0),
                total_reviews: Number(reviewStats[0].total_reviews || 0)
            }
        });

    } catch (error) {
        console.error("Admin dashboard error:", error);

        return res.status(500).json({
            message: "Unable to retrieve admin dashboard statistics."
        });
    }
};

module.exports = {
    getAdminDashboardStats
};