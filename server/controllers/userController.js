const pool = require("../config/db");
const bcrypt = require("bcryptjs");

// GET ALL USERS
const getUsers = async (req, res) => {
    try {
        const [users] = await pool.execute(`
            SELECT
                id,
                full_name,
                username,
                email,
                role,
                status,
                last_login,
                created_at,
                updated_at
            FROM login
            ORDER BY id DESC
        `);

        res.json({
            success: true,
            users
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch users"
        });
    }
};


// GET SINGLE USER
const getUserById = async (req, res) => {
    try {
        const [users] = await pool.execute(
            `SELECT id, full_name, username, email, role, status
             FROM login WHERE id = ?`,
            [req.params.id]
        );

        if (!users.length) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            user: users[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch user"
        });
    }
};


// ADD USER
const addUser = async (req, res) => {
    try {
        const {
            full_name,
            username,
            email,
            password,
            role,
            status
        } = req.body;

        if (!full_name || !username || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, username and password are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        const [existing] = await pool.execute(
            `SELECT id FROM login
             WHERE username = ?
             OR (? IS NOT NULL AND email = ?)
             LIMIT 1`,
            [username, email || null, email || null]
        );

        if (existing.length) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            });
        }

        const password_hash = await bcrypt.hash(password, 10);

        const [result] = await pool.execute(
            `INSERT INTO login
            (full_name, username, email, password_hash, role, status)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                full_name,
                username,
                email || null,
                password_hash,
                role || "staff",
                status === undefined ? 1 : Number(status)
            ]
        );

        res.status(201).json({
            success: true,
            message: "User created successfully",
            userId: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to create user"
        });
    }
};


// UPDATE USER
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            full_name,
            username,
            email,
            password,
            role,
            status
        } = req.body;

        const [users] = await pool.execute(
            "SELECT * FROM login WHERE id = ?",
            [id]
        );

        if (!users.length) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (!full_name || !username) {
            return res.status(400).json({
                success: false,
                message: "Name and username are required"
            });
        }

        if (password && password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }

        if (Number(id) === Number(req.user.id) && Number(status) === 0) {
            return res.status(400).json({
                success: false,
                message: "You cannot deactivate your own account"
            });
        }

        const [duplicate] = await pool.execute(
            `SELECT id FROM login
             WHERE (username = ? OR (? IS NOT NULL AND email = ?))
             AND id != ?
             LIMIT 1`,
            [username, email || null, email || null, id]
        );

        if (duplicate.length) {
            return res.status(409).json({
                success: false,
                message: "Username or email already exists"
            });
        }

        let sql = `
            UPDATE login SET
            full_name = ?,
            username = ?,
            email = ?,
            role = ?,
            status = ?
        `;

        const values = [
            full_name,
            username,
            email || null,
            role || "staff",
            status === undefined ? users[0].status : Number(status)
        ];

        if (password) {
            const hash = await bcrypt.hash(password, 10);

            sql += ", password_hash = ?";
            values.push(hash);
        }

        sql += " WHERE id = ?";
        values.push(id);

        await pool.execute(sql, values);

        res.json({
            success: true,
            message: "User updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to update user"
        });
    }
};


// DELETE USER
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (Number(id) === Number(req.user.id)) {
            return res.status(400).json({
                success: false,
                message: "You cannot delete your own account"
            });
        }

        const [result] = await pool.execute(
            "DELETE FROM login WHERE id = ?",
            [id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to delete user"
        });
    }
};


module.exports = {
    getUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser
};