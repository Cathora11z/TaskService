const db = require("../config/db");

// GET ALL AVAILABLE SERVICES
const getAllServices = async (req, res) => {
    try {
        const [services] = await db.promise().query(`
            SELECT
                s.*,
                c.category_name,
                u.full_name AS provider_name
            FROM services s
            LEFT JOIN service_categories c
                ON s.category_id = c.id
            LEFT JOIN users u
                ON s.provider_id = u.id
            WHERE s.is_available = 1
            ORDER BY s.id DESC
        `);

        res.status(200).json(services);

    } catch (error) {
        console.error("Services error:", error);
        res.status(500).json({
            message: "Unable to retrieve services."
        });
    }
};


// GET SINGLE SERVICE
const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;

        const [services] = await db.promise().query(`
            SELECT
                s.*,
                c.category_name,
                u.full_name AS provider_name
            FROM services s
            LEFT JOIN service_categories c
                ON s.category_id = c.id
            LEFT JOIN users u
                ON s.provider_id = u.id
            WHERE s.id = ?
        `, [id]);

        if (services.length === 0) {
            return res.status(404).json({
                message: "Service not found."
            });
        }

        res.status(200).json(services[0]);

    } catch (error) {
        console.error("Service error:", error);
        res.status(500).json({
            message: "Unable to retrieve service."
        });
    }
};


// ADD NEW SERVICE
const addService = async (req, res) => {
    try {
        const provider_id = req.user.id;

        const {
            category_id,
            service_name,
            description,
            price,
            location,
            city,
            state,
            image
        } = req.body;

        if (!category_id || !service_name || !service_name.trim()) {
            return res.status(400).json({
                message: "Category and service name are required."
            });
        }

        if (
            price !== undefined &&
            price !== null &&
            (price === "" || !Number.isFinite(Number(price)) ||
            Number(price) < 0)
        ) {
            return res.status(400).json({
                message: "Please provide a valid price."
            });
        }

        const [result] = await db.promise().query(`
            INSERT INTO services (
                provider_id,
                category_id,
                service_name,
                description,
                price,
                location,
                city,
                state,
                image
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            provider_id,
            category_id,
            service_name.trim(),
            description || null,
            price ?? null,
            location || null,
            city || null,
            state || null,
            image || null
        ]);

        res.status(201).json({
            message: "Service added successfully.",
            serviceId: result.insertId
        });

    } catch (error) {
        console.error("Add service error:", error);
        res.status(500).json({
            message: "Unable to add service."
        });
    }
};


// UPDATE SERVICE
const updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const provider_id = req.user.id;

        const {
            category_id,
            service_name,
            description,
            price,
            location,
            city,
            state,
            image
        } = req.body;

        // CHECK SERVICE OWNERSHIP
        const [existing] = await db.promise().query(
            "SELECT id FROM services WHERE id = ? AND provider_id = ?",
            [id, provider_id]
        );

        if (existing.length === 0) {
            return res.status(404).json({
                message: "Service not found or access denied."
            });
        }

        if (!category_id || !service_name || !service_name.trim()) {
            return res.status(400).json({
                message: "Category and service name are required."
            });
        }

        if (
            price !== undefined &&
            price !== null &&
            (price === "" || !Number.isFinite(Number(price)) ||
            Number(price) < 0)
        ) {
            return res.status(400).json({
                message: "Please provide a valid price."
            });
        }

        await db.promise().query(`
            UPDATE services
            SET
                category_id = ?,
                service_name = ?,
                description = ?,
                price = ?,
                location = ?,
                city = ?,
                state = ?,
                image = ?
            WHERE id = ? AND provider_id = ?
        `, [
            category_id,
            service_name.trim(),
            description || null,
            price ?? null,
            location || null,
            city || null,
            state || null,
            image || null,
            id,
            provider_id
        ]);

        res.status(200).json({
            message: "Service updated successfully."
        });

    } catch (error) {
        console.error("Update service error:", error);
        res.status(500).json({
            message: "Unable to update service."
        });
    }
};


// DELETE SERVICE
const deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const provider_id = req.user.id;

        const [result] = await db.promise().query(
            "DELETE FROM services WHERE id = ? AND provider_id = ?",
            [id, provider_id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Service not found or access denied."
            });
        }

        res.status(200).json({
            message: "Service deleted successfully."
        });

    } catch (error) {
        console.error("Delete service error:", error);

        if (error.code === "ER_ROW_IS_REFERENCED_2") {
            return res.status(409).json({
                message: "This service has existing bookings and cannot be deleted."
            });
        }

        res.status(500).json({
            message: "Unable to delete service."
        });
    }
};


// CHANGE SERVICE AVAILABILITY
const updateServiceAvailability = async (req, res) => {
    try {
        const { id } = req.params;
        const provider_id = req.user.id;
        const { is_available } = req.body;

        if (![0, 1, false, true].includes(is_available)) {
            return res.status(400).json({
                message: "Availability must be 0 or 1."
            });
        }

        const [result] = await db.promise().query(
            `UPDATE services
             SET is_available = ?
             WHERE id = ? AND provider_id = ?`,
            [Number(is_available), id, provider_id]
        );

        if (result.affectedRows === 0) {
            const [existing] = await db.promise().query(
                "SELECT id FROM services WHERE id = ? AND provider_id = ?",
                [id, provider_id]
            );

            if (existing.length === 0) {
                return res.status(404).json({
                    message: "Service not found or access denied."
                });
            }
        }

        res.status(200).json({
            message: "Service availability updated successfully."
        });

    } catch (error) {
        console.error("Availability error:", error);
        res.status(500).json({
            message: "Unable to update availability."
        });
    }
};


// EXPORT FUNCTIONS
module.exports = {
    getAllServices,
    getServiceById,
    addService,
    updateService,
    deleteService,
    updateServiceAvailability
};