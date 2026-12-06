const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const multer = require("multer");
const path = require("path");

const {
    getItems,
    getItemById,
    addItem,
    updateItem,
    deleteItem,
    importItemsExcel
} = require("../controllers/itemController");


// ======================================
// MULTER CONFIGURATION
// ======================================

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, "../uploads/items"));
    },

    filename: (req, file, cb) => {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1E9);

        cb(null, uniqueName + path.extname(file.originalname));
    }
});

const imageUpload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowed = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowed.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG and WEBP images are allowed"));
        }
    }
});


// Excel Upload - Memory Storage
const excelUpload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 15 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();

        if (extension === ".xlsx") {
            cb(null, true);
        } else {
            cb(new Error("Only XLSX files are allowed"));
        }
    }
});


// ======================================
// AUTHENTICATION
// ======================================

router.use(authMiddleware);
router.use(roleMiddleware("admin"));


// ======================================
// ITEM MASTER APIs
// ======================================

router.get("/", getItems);

router.get("/:id", getItemById);

router.post("/", imageUpload.single("image"), addItem);

router.put("/:id", imageUpload.single("image"), updateItem);

router.delete("/:id", deleteItem);


// ======================================
// EXCEL IMPORT
// ======================================

router.post(
    "/import-excel",
    excelUpload.single("file"),
    importItemsExcel
);


module.exports = router;