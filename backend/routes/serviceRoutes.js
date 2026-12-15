const express = require("express");
const router = express.Router();

const {
    getAllServices,
    getServiceById,
    addService,
    updateService,
    deleteService,
    updateServiceAvailability
} = require("../controllers/serviceController");

const authMiddleware = require("../middleware/authMiddleware");
const providerMiddleware = require("../middleware/providerMiddleware");

// PUBLIC ROUTES
router.get("/", getAllServices);
router.get("/:id", getServiceById);

// PROTECTED PROVIDER ROUTES
router.post("/", authMiddleware, providerMiddleware, addService);

router.put("/:id", authMiddleware, providerMiddleware, updateService);

router.delete("/:id", authMiddleware, providerMiddleware, deleteService);

router.patch(
    "/:id/availability",
    authMiddleware,
    providerMiddleware,
    updateServiceAvailability
);

module.exports = router;