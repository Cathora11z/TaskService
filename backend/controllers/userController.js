
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const {
            full_name,
            email,
            phone,
            password,
            role,
            address,
            city,
            state
        } = req.body;

        // VALIDATE REQUIRED FIELDS
        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: "Full name, email and password are required."
            });
        }

        if (
            typeof full_name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid registration information."
            });
        }

        const cleanName = full_name.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (!cleanName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                message: "Please provide a valid name and email address."
            });
        }

        // VALIDATE PASSWORD
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long."
            });
        }

        // VALIDATE USER ROLE
        const userRole = role
            ? String(role).trim().toLowerCase()
            : "customer";

        if (!["customer", "provider"].includes(userRole)) {
            return res.status(400).json({
                message: "Invalid user role."
            });
        }

        // CHECK EXISTING EMAIL
        const [existingUsers] = await db.promise().query(
            "SELECT id FROM users WHERE email = ?",
            [cleanEmail]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // INSERT USER INTO DATABASE
        const [result] = await db.promise().query(
            `INSERT INTO users
            (full_name, email, phone, password_hash, role, address, city, state)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                cleanName,
                cleanEmail,
                phone ? String(phone).trim() : null,
                hashedPassword,
                userRole,
                address ? String(address).trim() : null,
                city ? String(city).trim() : null,
                state ? String(state).trim() : null
            ]
        );

        // RETURN REGISTERED USER DETAILS
        return res.status(201).json({
            message: "Registration successful!",
            user: {
                id: result.insertId,
                full_name: cleanName,
                email: cleanEmail,
                phone: phone || null,
                address: address || null,
                city: city || null,
                state: state || null,
                role: userRole
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "This email is already registered."
            });
        }

        return res.status(500).json({
            message: "Something went wrong during registration."
        });
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // VALIDATE INPUT
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        if (typeof email !== "string" || typeof password !== "string") {
            return res.status(400).json({
                message: "Invalid login information."
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        // CHECK JWT SECRET
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is missing.");

            return res.status(500).json({
                message: "Server authentication configuration error."
            });
        }

        // FIND USER
        const [users] = await db.promise().query(
            `SELECT id, full_name, email, phone, password_hash,
            role, address, city, state
            FROM users
            WHERE email = ?`,
            [cleanEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        const user = users[0];

        // VERIFY PASSWORD
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // GENERATE JWT TOKEN
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // RETURN USER DETAILS
        return res.status(200).json({
            message: "Login successful!",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                city: user.city,
                state: user.state,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong during login."
        });
    }
};


// EXPORT FUNCTIONS
module.exports = {
    registerUser,
    loginUser
};
