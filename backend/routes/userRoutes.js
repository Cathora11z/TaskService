const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/userController");

// USER REGISTRATION
router.post("/register", registerUser);

// USER LOGIN
router.post("/login", loginUser);

module.exports = router;