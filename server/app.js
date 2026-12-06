const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const pool = require("./config/db");

const authMiddleware = require("./middleware/authMiddleware");
const roleMiddleware = require("./middleware/roleMiddleware");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");

const app = express();

// ======================================
// CORS
// ======================================

const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173"
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json());

// ======================================
// STATIC IMAGE FILES
// ======================================

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// ======================================
// HOME API
// ======================================

app.get("/", (req, res) => {
    res.send("RUDRA ERP Backend Running Successfully");
});

// ======================================
// DATABASE TEST
// ======================================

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

// ======================================
// AUTHENTICATION ROUTES
// ======================================

app.use("/api/auth", authRoutes);

// AUTH PROFILE
app.get("/api/auth/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Authenticated successfully",
        user: req.user
    });
});

// ======================================
// USER MASTER ROUTES
// ======================================

app.use("/api/users", userRoutes);

// ======================================
// ITEM MASTER ROUTES
// ======================================

app.use("/api/items", itemRoutes);

// ======================================
// ADMIN DASHBOARD
// ======================================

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

// ======================================
// STAFF DASHBOARD
// ======================================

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

// ======================================
// SERVER
// ======================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`RUDRA ERP Server Running on Port ${PORT}`);
});