const pool = require("../config/db");
const ExcelJS = require("exceljs");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

// IMAGE UPLOAD DIRECTORY
const uploadDir = path.join(__dirname, "../uploads/items");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}


// ======================================
// CREATE ITEM MASTER TABLE
// ======================================

const createItemTable = async () => {
    try {
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS itemmaster (
                id INT AUTO_INCREMENT PRIMARY KEY,
                itemcode VARCHAR(100) NOT NULL UNIQUE,
                image VARCHAR(255) DEFAULT NULL,
                description VARCHAR(255) DEFAULT NULL,
                size VARCHAR(100) DEFAULT NULL,
                ctns INT DEFAULT 0,
                packing INT DEFAULT 0,
                qty INT DEFAULT 0,
                purrate DECIMAL(15,2) DEFAULT 0.00,
                amount DECIMAL(15,2) DEFAULT 0.00,
                status TINYINT DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP
            )
        `);

        console.log("Item Master Table Ready");

    } catch (error) {
        console.error("Item Table Error:", error);
        throw error;
    }
};


// ======================================
// GET ALL ITEMS
// ======================================

const getItems = async (req, res) => {
    try {
        await createItemTable();

        const [items] = await pool.execute(`
            SELECT *
            FROM itemmaster
            ORDER BY id DESC
        `);

        res.json({
            success: true,
            items
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch items"
        });
    }
};


// ======================================
// GET SINGLE ITEM
// ======================================

const getItemById = async (req, res) => {
    try {
        await createItemTable();

        const [items] = await pool.execute(
            `SELECT * FROM itemmaster WHERE id = ?`,
            [req.params.id]
        );

        if (!items.length) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.json({
            success: true,
            item: items[0]
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch item"
        });
    }
};


// ======================================
// ADD ITEM
// ======================================

const addItem = async (req, res) => {
    try {
        await createItemTable();

        const {
            itemcode,
            description,
            size,
            ctns,
            packing,
            qty,
            purrate,
            amount,
            status
        } = req.body;

        if (!itemcode) {
            return res.status(400).json({
                success: false,
                message: "Item Code is required"
            });
        }

        const [existing] = await pool.execute(
            `SELECT id FROM itemmaster WHERE itemcode = ?`,
            [itemcode]
        );

        if (existing.length) {
            return res.status(409).json({
                success: false,
                message: "Item Code already exists"
            });
        }

        const image = req.file
            ? `/uploads/items/${req.file.filename}`
            : null;

        const [result] = await pool.execute(`
            INSERT INTO itemmaster
            (
                itemcode,
                image,
                description,
                size,
                ctns,
                packing,
                qty,
                purrate,
                amount,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            itemcode,
            image,
            description || null,
            size || null,
            Number(ctns) || 0,
            Number(packing) || 0,
            Number(qty) || 0,
            Number(purrate) || 0,
            Number(amount) || 0,
            status === undefined ? 1 : Number(status)
        ]);

        res.status(201).json({
            success: true,
            message: "Item created successfully",
            itemId: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to create item"
        });
    }
};


// ======================================
// UPDATE ITEM
// ======================================

const updateItem = async (req, res) => {
    try {
        await createItemTable();

        const { id } = req.params;

        const {
            itemcode,
            description,
            size,
            ctns,
            packing,
            qty,
            purrate,
            amount,
            status
        } = req.body;

        const [items] = await pool.execute(
            `SELECT * FROM itemmaster WHERE id = ?`,
            [id]
        );

        if (!items.length) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        if (!itemcode) {
            return res.status(400).json({
                success: false,
                message: "Item Code is required"
            });
        }

        const [duplicate] = await pool.execute(
            `SELECT id FROM itemmaster
             WHERE itemcode = ? AND id != ?`,
            [itemcode, id]
        );

        if (duplicate.length) {
            return res.status(409).json({
                success: false,
                message: "Item Code already exists"
            });
        }

        const image = req.file
            ? `/uploads/items/${req.file.filename}`
            : items[0].image;

        await pool.execute(`
            UPDATE itemmaster SET
                itemcode = ?,
                image = ?,
                description = ?,
                size = ?,
                ctns = ?,
                packing = ?,
                qty = ?,
                purrate = ?,
                amount = ?,
                status = ?
            WHERE id = ?
        `, [
            itemcode,
            image,
            description || null,
            size || null,
            Number(ctns) || 0,
            Number(packing) || 0,
            Number(qty) || 0,
            Number(purrate) || 0,
            Number(amount) || 0,
            status === undefined
                ? items[0].status
                : Number(status),
            id
        ]);

        res.json({
            success: true,
            message: "Item updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to update item"
        });
    }
};


// ======================================
// DELETE ITEM
// ======================================

const deleteItem = async (req, res) => {
    try {
        await createItemTable();

        const { id } = req.params;

        const [result] = await pool.execute(
            `DELETE FROM itemmaster WHERE id = ?`,
            [id]
        );

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.json({
            success: true,
            message: "Item deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to delete item"
        });
    }
};


// ======================================
// EXCEL HEADER NORMALIZATION
// ======================================

const normalizeHeader = (value) => {
    return String(value || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
};


// ======================================
// IMPORT ITEMS FROM EXCEL
// INCLUDING EMBEDDED IMAGES
// ======================================

const importItemsExcel = async (req, res) => {
    const connection = await pool.getConnection();

    const savedImages = [];

    try {
        await createItemTable();

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an Excel file"
            });
        }

        const workbook = new ExcelJS.Workbook();

        await workbook.xlsx.load(req.file.buffer);

        const worksheet = workbook.worksheets[0];

        if (!worksheet) {
            return res.status(400).json({
                success: false,
                message: "Excel worksheet not found"
            });
        }

        // FIND HEADER COLUMNS

        const headers = {};

        worksheet.getRow(1).eachCell((cell, colNumber) => {
            headers[normalizeHeader(cell.value)] = colNumber;
        });

        const findColumn = (...names) => {
            for (const name of names) {
                const col = headers[normalizeHeader(name)];

                if (col) return col;
            }

            return null;
        };

        const columns = {
            itemcode: findColumn("ITEMCODE", "ITEM CODE", "ITEM NO", "ITEMNO"),
            image: findColumn("IMAGE", "IMAGE NAME", "DESIGN"),
            description: findColumn("DESCRIPTION"),
            size: findColumn("SIZE", "UNIT"),
            ctns: findColumn("CTNS", "CTN QTY", "CARTONS"),
            packing: findColumn("PACKING"),
            qty: findColumn("QTY", "QUANTITY"),
            purrate: findColumn("PURRATE", "PUR RATE", "UNIT PRICE"),
            amount: findColumn("AMOUNT")
        };

        if (!columns.itemcode) {
            return res.status(400).json({
                success: false,
                message: "Item Code column not found in Excel"
            });
        }

        // EXTRACT EMBEDDED EXCEL IMAGES

        const imageMap = new Map();

        const excelImages = worksheet.getImages();

        for (const excelImage of excelImages) {
            const imageData = workbook.getImage(excelImage.imageId);

            if (!imageData || !imageData.buffer) continue;

            const rowNumber = excelImage.range.tl.nativeRow + 1;

            const extension = imageData.extension || "png";

            const safeExtension = ["png", "jpg", "jpeg", "webp"]
                .includes(extension.toLowerCase())
                ? extension.toLowerCase()
                : "png";

            const filename =
                `${crypto.randomUUID()}.${safeExtension}`;

            const filePath = path.join(uploadDir, filename);

            fs.writeFileSync(filePath, imageData.buffer);

            savedImages.push(filePath);

            imageMap.set(
                rowNumber,
                `/uploads/items/${filename}`
            );
        }

        await connection.beginTransaction();

        let imported = 0;
        let skipped = 0;

        const errors = [];

        for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
            const row = worksheet.getRow(rowNumber);

            const getValue = (column) => {
                if (!column) return null;

                const value = row.getCell(column).value;

                if (value && typeof value === "object") {
                    return value.text || value.result || null;
                }

                return value === undefined || value === null
                    ? null
                    : value;
            };

            const itemcode = String(
                getValue(columns.itemcode) || ""
            ).trim();

            if (!itemcode) continue;

            const [existing] = await connection.execute(
                `SELECT id FROM itemmaster WHERE itemcode = ?`,
                [itemcode]
            );

            if (existing.length) {
                skipped++;
                errors.push(`Row ${rowNumber}: ${itemcode} already exists`);
                continue;
            }

            const imagePath = imageMap.get(rowNumber) || null;

            const description = getValue(columns.description);
            const size = getValue(columns.size);

            const ctns = Number(getValue(columns.ctns)) || 0;
            const packing = Number(getValue(columns.packing)) || 0;
            const qty = Number(getValue(columns.qty)) || 0;
            const purrate = Number(getValue(columns.purrate)) || 0;
            const amount = Number(getValue(columns.amount)) || 0;

            await connection.execute(`
                INSERT INTO itemmaster
                (
                    itemcode,
                    image,
                    description,
                    size,
                    ctns,
                    packing,
                    qty,
                    purrate,
                    amount,
                    status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
            `, [
                itemcode,
                imagePath,
                description ? String(description) : null,
                size ? String(size) : null,
                ctns,
                packing,
                qty,
                purrate,
                amount
            ]);

            imported++;
        }

        await connection.commit();

        res.json({
            success: true,
            message: "Excel import completed",
            imported,
            skipped,
            errors
        });

    } catch (error) {
        await connection.rollback();

        // Remove extracted files if import fails
        for (const filePath of savedImages) {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        console.error("Excel Import Error:", error);

        res.status(500).json({
            success: false,
            message: "Excel import failed"
        });

    } finally {
        connection.release();
    }
};


// ======================================
// EXPORT CONTROLLER FUNCTIONS
// ======================================

module.exports = {
    createItemTable,
    getItems,
    getItemById,
    addItem,
    updateItem,
    deleteItem,
    importItemsExcel
};