const db = require("../config/db");

// GET LOGGED-IN PROVIDER PROFILE
const getMyProfile = async (req, res) => {
    try {
        const providerId = req.user.id;

        const [profiles] = await db.promise().query(
            `SELECT
                pp.*,
                u.full_name,
                u.email,
                u.phone,
                u.profile_image,
                u.address,
                u.city,
                u.state,
                sc.category_name
            FROM provider_profiles pp
            JOIN users u ON pp.provider_id = u.id
            LEFT JOIN service_categories sc
                ON pp.category_id = sc.id
            WHERE pp.provider_id = ?`,
            [providerId]
        );

        if (profiles.length === 0) {
            return res.status(404).json({
                message: "Provider profile not found."
            });
        }

        res.status(200).json({
            message: "Provider profile retrieved successfully.",
            profile: profiles[0]
        });

    } catch (error) {
        console.error("Get provider profile error:", error);

        res.status(500).json({
            message: "Unable to retrieve provider profile."
        });
    }
};


// CREATE OR UPDATE PROVIDER PROFILE
const saveProviderProfile = async (req, res) => {
    try {
        const providerId = req.user.id;

        const {
            category_id,
            professional_title,
            experience,
            bio
        } = req.body;

        if (!professional_title || !professional_title.trim()) {
            return res.status(400).json({
                message: "Professional title is required."
            });
        }

        let categoryId = null;

        if (category_id !== undefined && category_id !== null && category_id !== "") {
            categoryId = Number(category_id);

            if (!Number.isInteger(categoryId) || categoryId <= 0) {
                return res.status(400).json({
                    message: "Please provide a valid category."
                });
            }

            const [categories] = await db.promise().query(
                "SELECT id FROM service_categories WHERE id = ?",
                [categoryId]
            );

            if (categories.length === 0) {
                return res.status(400).json({
                    message: "Selected service category does not exist."
                });
            }
        }

        const [existingProfiles] = await db.promise().query(
            "SELECT id FROM provider_profiles WHERE provider_id = ?",
            [providerId]
        );

        if (existingProfiles.length > 0) {
            await db.promise().query(
                `UPDATE provider_profiles
                 SET category_id = ?,
                     professional_title = ?,
                     experience = ?,
                     bio = ?
                 WHERE provider_id = ?`,
                [
                    categoryId,
                    professional_title.trim(),
                    experience || null,
                    bio || null,
                    providerId
                ]
            );

            return res.status(200).json({
                message: "Provider profile updated successfully."
            });
        }

        await db.promise().query(
            `INSERT INTO provider_profiles
                (provider_id, category_id, professional_title, experience, bio)
             VALUES (?, ?, ?, ?, ?)`,
            [
                providerId,
                categoryId,
                professional_title.trim(),
                experience || null,
                bio || null
            ]
        );

        res.status(201).json({
            message: "Provider profile created successfully."
        });

    } catch (error) {
        console.error("Save provider profile error:", error);

        res.status(500).json({
            message: "Unable to save provider profile."
        });
    }
};


// GET PUBLIC PROVIDER PROFILE
const getPublicProviderProfile = async (req, res) => {
    try {
        const providerId = Number(req.params.providerId);

        if (!Number.isInteger(providerId) || providerId <= 0) {
            return res.status(400).json({
                message: "Invalid provider ID."
            });
        }

        const [profiles] = await db.promise().query(
            `SELECT
                pp.id,
                pp.provider_id,
                pp.professional_title,
                pp.experience,
                pp.bio,
                pp.created_at,
                u.full_name,
                u.profile_image,
                u.address,
                u.city,
                u.state,
                sc.category_name
            FROM provider_profiles pp
            JOIN users u ON pp.provider_id = u.id
            LEFT JOIN service_categories sc
                ON pp.category_id = sc.id
            WHERE pp.provider_id = ?
            AND u.role = 'provider'`,
            [providerId]
        );

        if (profiles.length === 0) {
            return res.status(404).json({
                message: "Provider profile not found."
            });
        }

        res.status(200).json({
            message: "Public provider profile retrieved successfully.",
            profile: profiles[0]
        });

    } catch (error) {
        console.error("Get public provider profile error:", error);

        res.status(500).json({
            message: "Unable to retrieve provider profile."
        });
    }
};


module.exports = {
    getMyProfile,
    saveProviderProfile,
    getPublicProviderProfile
};