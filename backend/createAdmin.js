
const db = require("./config/db");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (question) => {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
};

const createAdmin = async () => {
    try {
        const email = "TaskService@gmail.com".toLowerCase();

        const [existingUsers] = await db.promise().query(
            "SELECT id, role FROM users WHERE email = ?",
            [email]
        );

        if (existingUsers.length > 0) {
            console.log(
                `This email already exists with role: ${existingUsers[0].role}`
            );
            console.log("No account was changed.");
            return;
        }

        const fullName = await ask("Enter administrator's full name: ");
        const password = await ask("Create administrator password: ");
        const confirmPassword = await ask("Confirm administrator password: ");

        if (!fullName.trim()) {
            throw new Error("Full name is required.");
        }

        if (password.length < 12) {
            throw new Error("Use a password of at least 12 characters.");
        }

        if (password !== confirmPassword) {
            throw new Error("Passwords do not match.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.promise().query(
            `INSERT INTO users
            (full_name, email, password_hash, role, is_verified)
            VALUES (?, ?, ?, 'admin', 1)`,
            [fullName.trim(), email, hashedPassword]
        );

        console.log("Administrator account created successfully!");

    } catch (error) {
        console.error("Admin creation failed:", error.message);

    } finally {
        rl.close();
        db.end();
    }
};

createAdmin();
