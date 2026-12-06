const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Verify current user from database
        const [users] = await pool.execute(
            `SELECT id, full_name, username, email, role, status
             FROM login
             WHERE id = ?
             LIMIT 1`,
            [decoded.id]
        );

        if (!users.length || Number(users[0].status) !== 1) {
            return res.status(401).json({
                success: false,
                message: "Account inactive or user not found."
            });
        }

        // Use latest database role, not old JWT role
        req.user = users[0];

        next();

    } catch (error) {
        console.error("Auth Middleware Error:", error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};

module.exports = authMiddleware;