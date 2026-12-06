const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    getUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser
} = require("../controllers/userController");

// All User Master APIs require Admin Login
router.use(authMiddleware);
router.use(roleMiddleware("admin"));

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", addUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;