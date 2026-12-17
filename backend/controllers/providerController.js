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
                u.id AS provider_id,
                u.full_name,
                u.profile_image,
                u.address,
                u.city,
                u.state,
                pp.id AS profile_id,
                pp.professional_title,
                pp.experience,
                pp.bio,
                pp.created_at,
                sc.category_name
            FROM users u
            LEFT JOIN provider_profiles pp
                ON pp.provider_id = u.id
            LEFT JOIN service_categories sc
                ON pp.category_id = sc.id
            WHERE u.id = ?
            AND LOWER(TRIM(u.role)) = 'provider'`,
            [providerId]
        );

        if (profiles.length === 0) {
            return res.status(404).json({
                message: "Provider not found."
            });
        }

        return res.status(200).json({
            message: "Public provider profile retrieved successfully.",
            profile: profiles[0]
        });

    } catch (error) {
        console.error("Get public provider profile error:", error);

        return res.status(500).json({
            message: "Unable to retrieve provider profile."
        });
    }
};