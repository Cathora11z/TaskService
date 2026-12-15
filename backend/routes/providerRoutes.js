const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getMyProfile,
    saveProviderProfile,
    getPublicProviderProfile
} = require("../controllers/providerController");

// PROVIDER'S PRIVATE PROFILE
router.get(
    "/me",
    authMiddleware,
    roleMiddleware("provider"),
    getMyProfile
);

// CREATE PROVIDER PROFILE
router.post(
    "/me",
    authMiddleware,
    roleMiddleware("provider"),
    saveProviderProfile
);

// UPDATE PROVIDER PROFILE
router.put(
    "/me",
    authMiddleware,
    roleMiddleware("provider"),
    saveProviderProfile
);

// PUBLIC PROFILE FOR CUSTOMERS
router.get("/:providerId", getPublicProviderProfile);

module.exports = router;