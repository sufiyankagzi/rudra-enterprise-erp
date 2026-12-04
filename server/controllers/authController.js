const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// LOGIN CONTROLLER
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validate Input
        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Username and password are required"
            });
        }

        // Find User
        const [users] = await pool.execute(
            `SELECT * FROM login WHERE username = ? LIMIT 1`,
            [username]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        const user = users[0];

        // Check User Status
        if (user.status !== 1) {
            return res.status(403).json({
                success: false,
                message: "Your account is inactive. Contact administrator."
            });
        }

        // Verify Password
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "8h"
            }
        );

        // Update Last Login
        await pool.execute(
            "UPDATE login SET last_login = NOW() WHERE id = ?",
            [user.id]
        );

        // Success Response
        return res.status(200).json({
            success: true,
            message: "Login Successful",

            token,

            user: {
                id: user.id,
                full_name: user.full_name,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports = { login };