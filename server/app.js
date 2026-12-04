const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const app = express();

// Middleware
// Middleware
const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173"
].filter(Boolean);

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://rudra-enterprise-erp.netlify.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json());

// Home API
app.get("/", (req, res) => {
    res.send("RUDRA ERP Backend Running Successfully");
});

// Database Test
app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT DATABASE() AS database_name"
        );

        res.json({
            success: true,
            message: "TiDB Connected Successfully",
            database: rows[0].database_name
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Database Connection Failed"
        });
    }
});

// Authentication Routes
app.use("/api/auth", authRoutes);

app.get("/api/auth/profile", authMiddleware, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Authenticated successfully",
        user: req.user
    });

});

app.get(
    "/api/admin/dashboard",
    authMiddleware,
    roleMiddleware("admin"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome Admin! You have full access."
        });
    }
);

app.get(
    "/api/staff/dashboard",
    authMiddleware,
    roleMiddleware("staff"),
    (req, res) => {
        res.status(200).json({
            success: true,
            message: "Welcome Staff! You have staff access."
        });
    }
);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`RUDRA ERP Server Running on Port ${PORT}`);
});