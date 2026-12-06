
import Swal from "sweetalert2";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../../context/useAuth";
import JsBarcode from "jsbarcode";
import axios from "axios";

import {
    MdAdd,
    MdSearch,
    MdEdit,
    MdDelete,
    MdClose,
    MdRefresh,
    MdInventory2,
    MdCheckCircle,
    MdCancel,
    MdImage,
    MdUploadFile,
    MdCloudUpload,
    MdCurrencyRupee,
    MdPrint,
    MdBarcodeReader,
    MdSelectAll,
    MdDeselect,
} from "react-icons/md";

const API_URL = import.meta.env.VITE_API_URL;
const API_BASE = API_URL?.replace(/\/+$/, "");

const INITIAL_FORM = {
    itemcode: "",
    description: "",
    size: "",
    ctns: 0,
    packing: 0,
    qty: 0,
    purrate: 0,
    amount: 0,
    status: 1,
};

const ItemMaster = () => {
    const { token } = useAuth();

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const [formData, setFormData] = useState(INITIAL_FORM);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const [showImportModal, setShowImportModal] = useState(false);
    const [excelFile, setExcelFile] = useState(null);
    const [importing, setImporting] = useState(false);

    // BARCODE STATES
    const [selectedIds, setSelectedIds] = useState([]);
    const [showBarcodeModal, setShowBarcodeModal] = useState(false);
    const [barcodeItems, setBarcodeItems] = useState([]);
    const [barcodeFormat, setBarcodeFormat] = useState("label");
    const [barcodeCopies, setBarcodeCopies] = useState(1);
    const [printing, setPrinting] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const imageInputRef = useRef(null);
    const excelInputRef = useRef(null);

    // API REQUEST
    const apiRequest = async (endpoint, options = {}) => {
        if (!API_BASE) {
            throw new Error("API URL is missing. Check your .env file.");
        }

        if (!token) {
            throw new Error("Session expired. Please login again.");
        }

        const isFormData = options.body instanceof FormData;

        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                Authorization: `Bearer ${token}`,
                ...(isFormData
                    ? {}
                    : { "Content-Type": "application/json" }),
                ...options.headers,
            },
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok || data.success === false) {
            throw new Error(data.message || "Something went wrong.");
        }

        return data;
    };

    // IMAGE URL
    const getImageUrl = (image) => {
        if (!image) return "";

        if (image.startsWith("http")) return image;

        return `${API_BASE}${image.startsWith("/") ? "" : "/"}${image}`;
    };

    // FETCH ITEMS
    const fetchItems = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await apiRequest("/api/items");

            setItems(Array.isArray(data.items) ? data.items : []);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchItems();
        } else {
            setLoading(false);
            setError("Please login to access Item Master.");
        }
    }, [token]);

    // SEARCH
    const filteredItems = useMemo(() => {
        const value = search.toLowerCase().trim();

        if (!value) return items;

        return items.filter((item) =>
            [
                item.itemcode,
                item.description,
                item.size,
            ].some((field) =>
                String(field || "").toLowerCase().includes(value)
            )
        );
    }, [items, search]);

    // PAGINATION CALCULATION
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    const paginatedItems = filteredItems.slice(startIndex, endIndex);

    // SUMMARY
    const totalQuantity = items.reduce(
        (sum, item) => sum + Number(item.qty || 0),
        0
    );

    const activeItems = items.filter(
        (item) => Number(item.status) === 1
    ).length;

    const totalStockValue = items.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
    );

    // FORMAT CURRENCY
    const formatAmount = (amount) =>
        Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

    // OPEN ADD
    const handleAdd = () => {
        setEditingItem(null);
        setFormData({ ...INITIAL_FORM });
        setImageFile(null);
        setImagePreview("");
        setError("");
        setShowModal(true);
    };

    // OPEN EDIT
    const handleEdit = (item) => {
        setEditingItem(item);

        setFormData({
            itemcode: item.itemcode || "",
            description: item.description || "",
            size: item.size || "",
            ctns: item.ctns ?? 0,
            packing: item.packing ?? 0,
            qty: item.qty ?? 0,
            purrate: item.purrate ?? 0,
            amount: item.amount ?? 0,
            status: Number(item.status),
        });

        setImageFile(null);
        setImagePreview(item.image ? getImageUrl(item.image) : "");
        setError("");
        setShowModal(true);
    };

    // INPUT CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            const updated = {
                ...prev,
                [name]: value,
            };

            if (name === "qty" || name === "purrate") {
                const qty = Number(
                    name === "qty" ? value : prev.qty || 0
                );

                const rate = Number(
                    name === "purrate" ? value : prev.purrate || 0
                );

                updated.amount = (qty * rate).toFixed(2);
            }

            return updated;
        });
    };

    // IMAGE CHANGE
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("Only JPG, PNG and WEBP images are allowed.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be below 5 MB.");
            e.target.value = "";
            return;
        }

        setError("");
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // SAVE ITEM
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.itemcode.trim()) {
            setError("Item Code is required.");
            return;
        }

        const payload = new FormData();

        Object.entries(formData).forEach(([key, value]) => {
            payload.append(key, value);
        });

        if (imageFile) {
            payload.append("image", imageFile);
        }

        try {
            setSaving(true);

            if (editingItem) {
                await apiRequest(`/api/items/${editingItem.id}`, {
                    method: "PUT",
                    body: payload,
                });

                setSuccess("Item updated successfully.");
            } else {
                await apiRequest("/api/items", {
                    method: "POST",
                    body: payload,
                });

                setSuccess("Item created successfully.");
            }

            setShowModal(false);
            setFormData({ ...INITIAL_FORM });
            setImageFile(null);
            setImagePreview("");

            await fetchItems();

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // DELETE ITEM
const handleDelete = async (item) => {

    const imageUrl = item.image
        ? getImageUrl(item.image)
        : null;

    // DELETE CONFIRMATION POPUP
    const result = await Swal.fire({
        title: "Delete Item?",

        html: `
            <div style="
                display:flex;
                flex-direction:column;
                align-items:center;
            ">

                ${
                    imageUrl
                        ? `
                            <img
                                src="${imageUrl}"
                                onerror="this.style.display='none'"
                                style="
                                    width:110px;
                                    height:110px;
                                    object-fit:cover;
                                    border-radius:14px;
                                    border:2px solid #E1E7EE;
                                    margin:10px auto 15px;
                                    background:#F4F6F9;
                                "
                            />
                        `
                        : `
                            <div style="
                                width:110px;
                                height:110px;
                                border-radius:14px;
                                background:#F4F6F9;
                                display:flex;
                                align-items:center;
                                justify-content:center;
                                margin:10px auto 15px;
                                font-size:40px;
                            ">
                                📦
                            </div>
                        `
                }

                <div style="
                    font-size:17px;
                    font-weight:700;
                    color:#203650;
                ">
                    ${item.itemcode}
                </div>

                <div style="
                    font-size:13px;
                    color:#64748B;
                    margin-top:5px;
                ">
                    ${item.description || "No Description"}
                </div>

                <div style="
                    font-size:13px;
                    color:#DC2626;
                    margin-top:18px;
                    font-weight:600;
                ">
                    Are you sure you want to delete this item?
                </div>

                <div style="
                    font-size:12px;
                    color:#94A3B8;
                    margin-top:5px;
                ">
                    This action cannot be undone!
                </div>

            </div>
        `,

        showCancelButton: true,
        confirmButtonText: "Yes, Delete",
        cancelButtonText: "Cancel",

        confirmButtonColor: "#DC2626",
        cancelButtonColor: "#203650",

        reverseButtons: true,
        buttonsStyling: true,

        customClass: {
            popup: "rounded-2xl",
            title: "text-[#203650]",
            confirmButton: "rounded-lg px-5 py-2",
            cancelButton: "rounded-lg px-5 py-2"
        }
    });

    if (!result.isConfirmed) return;

    // DELETE API
    try {

        Swal.fire({
            title: "Deleting Item...",
            text: "Please wait",
            allowOutsideClick: false,
            allowEscapeKey: false,
            showConfirmButton: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        await axios.delete(
            `${API_URL}/api/items/${item.id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        await fetchItems();

        setSelectedIds((prev) =>
            prev.filter((id) => id !== item.id)
        );

        // SUCCESS POPUP
        await Swal.fire({
            icon: "success",
            title: "Deleted Successfully!",
            html: `
                <div style="font-size:14px;color:#64748B;">
                    Item <strong style="color:#203650;">
                        ${item.itemcode}
                    </strong> has been deleted successfully.
                </div>
            `,
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
        });

    } catch (error) {

        console.error("DELETE ITEM ERROR:", error);
        console.error("SERVER RESPONSE:", error.response?.data);

        // ERROR POPUP
        Swal.fire({
            icon: "error",
            title: "Delete Failed!",

            html: `
                <div style="
                    font-size:13px;
                    color:#64748B;
                    line-height:1.6;
                ">
                    ${
                        error.response?.data?.message ||
                        error.response?.data?.error ||
                        error.message ||
                        "Unable to delete item."
                    }
                </div>

                <div style="
                    margin-top:10px;
                    font-size:12px;
                    color:#94A3B8;
                ">
                    Error Code: ${error.response?.status || "Network Error"}
                </div>
            `,

            confirmButtonText: "OK",
            confirmButtonColor: "#203650"
        });

    }
};
    // IMPORT EXCEL
    const handleImport = async (e) => {
        e.preventDefault();

        if (!excelFile) {
            setError("Please select an Excel file.");
            return;
        }

        const payload = new FormData();
        payload.append("file", excelFile);

        try {
            setImporting(true);
            setError("");

            const data = await apiRequest("/api/items/import-excel", {
                method: "POST",
                body: payload,
            });

            setSuccess(
                `Import completed! Imported: ${data.imported}, Skipped: ${data.skipped}`
            );

            setShowImportModal(false);
            setExcelFile(null);

            await fetchItems();

        } catch (err) {
            setError(err.message);
        } finally {
            setImporting(false);
        }
    };

    // SELECT SINGLE ITEM
    const toggleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((itemId) => itemId !== id)
                : [...prev, id]
        );
    };

    // SELECT ALL FILTERED ITEMS
    const allFilteredSelected =
        paginatedItems.length > 0 &&
        paginatedItems.every((item) => selectedIds.includes(item.id));

    const toggleSelectAll = () => {
        if (allFilteredSelected) {
            setSelectedIds((prev) =>
                prev.filter(
                    (id) => !paginatedItems.some((item) => item.id === id)
                )
            );
        } else {
            setSelectedIds((prev) => [
                ...new Set([
                    ...prev,
                    ...paginatedItems.map((item) => item.id),
                ]),
            ]);
        }
    };

    // OPEN BARCODE MODAL
    const openBarcodeModal = (itemsToPrint) => {
        if (!itemsToPrint.length) {
            setError("Please select at least one item.");
            return;
        }

        const invalidItem = itemsToPrint.find(
            (item) => !String(item.itemcode || "").trim()
        );

        if (invalidItem) {
            setError("Selected item has no Item Code.");
            return;
        }

        setBarcodeItems(itemsToPrint);
        setBarcodeFormat("label");
        setBarcodeCopies(1);
        setError("");
        setShowBarcodeModal(true);
    };

    // ESCAPE HTML
    const escapeHTML = (value) => {
        return String(value ?? "").replace(/[&<>"']/g, (char) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        })[char]);
    };

    // GENERATE BARCODE SVG
    const generateBarcodeSVG = (item) => {
        const svg = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        JsBarcode(svg, String(item.itemcode), {
            format: "CODE128",
            width: 1.5,
            height: 38,
            displayValue: true,
            fontSize: 10,
            margin: 2,
            background: "#ffffff",
            lineColor: "#000000",
        });

        return new XMLSerializer().serializeToString(svg);
    };

    // PRINT BARCODE
    const handleBarcodePrint = () => {
        const copies = Number(barcodeCopies);

        if (!Number.isInteger(copies) || copies < 1 || copies > 500) {
            setError("Enter copies between 1 and 500.");
            return;
        }

        if (!barcodeItems.length) return;

        let printWindow;

        try {
            setPrinting(true);

            const labels = [];

            barcodeItems.forEach((item) => {
                const barcodeSVG = generateBarcodeSVG(item);

                for (let i = 0; i < copies; i++) {
                    labels.push(`
                        <div class="barcode-label">
                            <div class="item-description">
                                ${escapeHTML(item.description || "")}
                            </div>

                            ${barcodeSVG}

                            <div class="item-size">
                                ${escapeHTML(item.size || "")}
                            </div>
                        </div>
                    `);
                }
            });

            printWindow = window.open("", "_blank");

            if (!printWindow) {
                alert("Please allow pop-ups to print Barcode.");
                setPrinting(false);
                return;
            }

            const isLabel = barcodeFormat === "label";

            printWindow.document.open();

            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>RUDRA ERP - Barcode Print</title>

                    <style>
                        * {
                            box-sizing: border-box;
                        }

                        html, body {
                            margin: 0;
                            padding: 0;
                            font-family: Arial, sans-serif;
                        }

                        .barcode-container {
                            display: grid;
                            grid-template-columns: repeat(3, 50mm);
                            grid-auto-rows: 25mm;
                            gap: 1mm;
                            justify-content: center;
                        }

                        .barcode-label {
                            width: 50mm;
                            height: 25mm;
                            padding: 1mm;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            overflow: hidden;
                            text-align: center;
                            break-inside: avoid;
                        }

                        .item-description {
                            width: 100%;
                            font-size: 8px;
                            font-weight: bold;
                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                            margin-bottom: 1px;
                        }

                        .barcode-label svg {
                            display: block;
                            width: 90%;
                            max-height: 14mm;
                        }

                        .item-size {
                            font-size: 7px;
                            margin-top: 1px;
                        }

                        ${isLabel ? `
                            @page {
                                size: 50mm 25mm;
                                margin: 0;
                            }

                            .barcode-container {
                                display: block;
                            }

                            .barcode-label {
                                width: 50mm;
                                height: 25mm;
                                break-after: page;
                            }

                            .barcode-label:last-child {
                                break-after: auto;
                            }
                        ` : `
                            @page {
                                size: A4 portrait;
                                margin: 8mm;
                            }
                        `}

                        @media screen {
                            body {
                                padding: 10px;
                            }

                            .barcode-label {
                                border: 1px dashed #aaa;
                            }
                        }
                    </style>
                </head>

                <body>
                    <div class="barcode-container">
                        ${labels.join("")}
                    </div>

                    <script>
                        window.onload = function() {
                            setTimeout(function() {
                                window.print();
                            }, 700);
                        };

                        window.onafterprint = function() {
                            window.close();
                        };
                    </script>
                </body>
                </html>
            `);

            printWindow.document.close();

            setShowBarcodeModal(false);

            setSelectedIds([]);

        } catch (err) {
            console.error(err);

            if (printWindow) {
                printWindow.close();
            }

            setError(err.message || "Barcode generation failed.");
        } finally {
            setPrinting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#E9EEF4] p-4 sm:p-6">

            {/* HEADER */}
            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-6">

                <div className="flex items-center gap-3">

                    <div className="w-12 h-12 rounded-xl bg-[#203650] flex items-center justify-center shadow-md">
                        <MdInventory2 className="text-2xl text-[#D6B36A]" />
                    </div>

                    <div>
                        <h1
                            className="text-3xl text-[#17283F]"
                            style={{ fontFamily: "'Bellefair', serif" }}
                        >
                            Item Master
                        </h1>

                        <p className="text-sm text-[#8490A0]">
                            Manage items, inventory and barcode labels
                        </p>
                    </div>

                </div>

                <div className="flex flex-wrap gap-2">

                    <button
                        onClick={() => {
                            setError("");
                            setExcelFile(null);
                            setShowImportModal(true);
                        }}
                        className="h-11 px-4 rounded-xl bg-[#203650] text-[#D6B36A] text-sm font-bold flex items-center gap-2 hover:bg-[#17283F] transition"
                    >
                        <MdUploadFile className="text-xl" />
                        Import Excel
                    </button>

                    <button
                        onClick={handleAdd}
                        className="h-11 px-5 rounded-xl bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold flex items-center gap-2 shadow-lg hover:-translate-y-0.5 transition"
                    >
                        <MdAdd className="text-xl" />
                        Add New Item
                    </button>

                </div>

            </div>

            {/* ALERTS */}
            {error && !showModal && !showImportModal && !showBarcodeModal && (
                <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex justify-between gap-3">
                    <span>{error}</span>
                    <button onClick={() => setError("")}>
                        <MdClose className="text-lg" />
                    </button>
                </div>
            )}

            {success && (
                <div className="mb-4 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm flex justify-between gap-3">
                    <span>{success}</span>
                    <button onClick={() => setSuccess("")}>
                        <MdClose className="text-lg" />
                    </button>
                </div>
            )}

            {/* SUMMARY */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

                <SummaryCard
                    title="Total Items"
                    value={items.length.toLocaleString("en-IN")}
                    icon={<MdInventory2 />}
                />

                <SummaryCard
                    title="Active Items"
                    value={activeItems.toLocaleString("en-IN")}
                    icon={<MdCheckCircle />}
                    color="text-green-600"
                />

                <SummaryCard
                    title="Total Quantity"
                    value={totalQuantity.toLocaleString("en-IN")}
                    icon={<MdInventory2 />}
                />

                <SummaryCard
                    title="Stock Amount"
                    value={`₹${formatAmount(totalStockValue)}`}
                    icon={<MdCurrencyRupee />}
                />

            </div>

            {/* ITEM LIST */}
            <div className="bg-white rounded-2xl border border-[#E1E7EE] shadow-sm overflow-hidden">

                <div className="p-4 sm:p-5 border-b border-[#E8EDF2] flex flex-col xl:flex-row gap-4 xl:items-center xl:justify-between">

                    <div>
                        <h2 className="text-lg font-bold text-[#17283F]">
                            Item List
                        </h2>

                        <p className="text-xs text-[#8490A0] mt-1">
                            {filteredItems.length} items found
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">

                        <div className="relative flex-1 min-w-[200px] sm:w-72">
                            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setCurrentPage(1);
                                }}
                                placeholder="Search item code, description..."
                                className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm outline-none focus:border-[#C49A52]"
                            />
                        </div>

                        <button
                            onClick={toggleSelectAll}
                            disabled={!filteredItems.length}
                            className="h-10 px-3 rounded-lg border border-[#DCE3EB] text-[#203650] flex items-center gap-2 text-sm font-semibold disabled:opacity-40"
                        >
                            {allFilteredSelected ? (
                                <>
                                    <MdDeselect className="text-lg" />
                                    Deselect
                                </>
                            ) : (
                                <>
                                    <MdSelectAll className="text-lg" />
                                    Select All
                                </>
                            )}
                        </button>

                        <button
                            onClick={() => openBarcodeModal(
                                items.filter((item) => selectedIds.includes(item.id))
                            )}
                            disabled={selectedIds.length === 0}
                            className="h-10 px-4 rounded-lg bg-[#203650] text-[#D6B36A] flex items-center gap-2 text-sm font-bold disabled:opacity-40"
                        >
                            <MdPrint className="text-lg" />
                            Print Selected ({selectedIds.length})
                        </button>

                        <button
                            onClick={fetchItems}
                            disabled={loading}
                            title="Refresh"
                            className="w-10 h-10 rounded-lg border border-[#DCE3EB] flex items-center justify-center text-[#203650]"
                        >
                            <MdRefresh className={`text-xl ${loading ? "animate-spin" : ""}`} />
                        </button>

                    </div>

                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1200px] text-left">

                        <thead className="bg-[#F4F6F9]">
                            <tr className="text-xs uppercase tracking-wider text-[#8490A0]">

                                <th className="px-2 py-4">
                                    Select
                                </th>

                                <th className="px-2 py-4">
                                    Image
                                </th>

                                <th className="px-2 py-4">
                                    Item Code
                                </th>

                                <th className="px-2 py-4">
                                    Description
                                </th>

                                <th className="px-2 py-4">
                                    Size
                                </th>

                                <th className="px-2 py-4">
                                    CTNS
                                </th>

                                <th className="px-2 py-4">
                                    Packing
                                </th>

                                <th className="px-2 py-4">
                                    Qty
                                </th>

                                <th className="px-2 py-4">
                                    Pur Rate
                                </th>

                                <th className="px-2 py-4">
                                    Amount
                                </th>

                                <th className="px-2 py-4">
                                    Status
                                </th>

                                <th className="px-2 py-4 text-center">
                                    Action
                                </th>

                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#EDF0F4]">

                            {loading ? (

                                <tr>
                                    <td colSpan="12" className="py-16 text-center">
                                        <div className="w-9 h-9 mx-auto border-4 border-[#E5D6B8] border-t-[#B88C43] rounded-full animate-spin" />
                                        <p className="mt-3 text-sm text-[#8490A0]">
                                            Loading items...
                                        </p>
                                    </td>
                                </tr>

                            ) : filteredItems.length === 0 ? (

                                <tr>
                                    <td colSpan="12" className="py-16 text-center">
                                        <MdInventory2 className="text-5xl text-[#C7CFD9] mx-auto" />

                                        <p className="mt-3 text-sm font-semibold text-[#17283F]">
                                            No items found
                                        </p>

                                        <p className="text-xs text-[#8490A0] mt-1">
                                            Add a new item or import your Excel file.
                                        </p>
                                    </td>
                                </tr>

                            ) : (

                                paginatedItems.map((item) => (

                                    <tr
                                        key={item.id}
                                        className={`hover:bg-[#FAFBFC] transition ${selectedIds.includes(item.id)
                                            ? "bg-[#F7F4ED]"
                                            : ""
                                            }`}
                                    >

                                        <td className="px-4 py-3">
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(item.id)}
                                                onChange={() => toggleSelect(item.id)}
                                                className="w-4 h-4 accent-[#203650] cursor-pointer"
                                            />
                                        </td>

                                        <td className="px-2 py-3">
                                            {item.image ? (
                                                <img
                                                    src={getImageUrl(item.image)}
                                                    alt={item.itemcode}
                                                    className="w-12 h-12 rounded-lg object-cover border border-[#E1E7EE]"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 rounded-lg bg-[#F4F6F9] flex items-center justify-center">
                                                    <MdImage className="text-2xl text-[#AAB4C1]" />
                                                </div>
                                            )}
                                        </td>

                                        <td className="px-2 py-3">
                                            <span className="text-sm font-bold text-[#203650]">
                                                {item.itemcode}
                                            </span>
                                        </td>

                                        <td className="px-2 py-3">
                                            <span className="text-sm text-[#43546A]">
                                                {item.description || "-"}
                                            </span>
                                        </td>

                                        <td className="px-2 py-3 text-sm text-[#43546A]">
                                            {item.size || "-"}
                                        </td>

                                        <td className="px-2 py-3 text-sm text-[#43546A]">
                                            {item.ctns ?? 0}
                                        </td>

                                        <td className="px-2 py-3 text-sm text-[#43546A]">
                                            {item.packing ?? 0}
                                        </td>

                                        <td className="px-2 py-3 text-sm font-semibold text-[#203650]">
                                            {Number(item.qty || 0).toLocaleString("en-IN")}
                                        </td>

                                        <td className="px-2 py-3 text-sm text-[#43546A]">
                                            ₹{formatAmount(item.purrate)}
                                        </td>

                                        <td className="px-2 py-3 text-sm font-semibold text-[#203650]">
                                            ₹{formatAmount(item.amount)}
                                        </td>

                                        <td className="px-2 py-3">
                                            {Number(item.status) === 1 ? (
                                                <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                                                    <MdCheckCircle /> Active
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1 text-xs font-semibold text-red-500">
                                                    <MdCancel /> Inactive
                                                </span>
                                            )}
                                        </td>

                                        <td className="sticky right-0 z-10 bg-white px-2 py-3 border-l border-[#E1E7EE]">
                                            <div className="flex justify-center gap-2">

                                                <button
                                                    onClick={() => openBarcodeModal([item])}
                                                    title="Print Barcode"
                                                    className="w-9 h-9 rounded-lg bg-[#D6B36A]/20 text-[#203650] flex items-center justify-center hover:bg-[#203650] hover:text-white transition"
                                                >
                                                    <MdPrint className="text-lg" />
                                                </button>

                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    title="Edit Item"
                                                    className="w-9 h-9 rounded-lg bg-[#203650]/10 text-[#203650] flex items-center justify-center hover:bg-[#203650] hover:text-white transition"
                                                >
                                                    <MdEdit className="text-lg" />
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(item)}
                                                    title="Delete Item"
                                                    className="w-9 h-9 rounded-lg bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition"
                                                >
                                                    <MdDelete className="text-lg" />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                <div className="px-5 py-4 border-t border-[#E8EDF2] flex flex-col sm:flex-row justify-between gap-2">

                    <p className="text-xs text-[#8490A0]">
                        Showing {filteredItems.length} of {items.length} items
                    </p>

                    <p className="text-xs text-[#8490A0]">
                        RUDRA ERP • Item Management
                    </p>

                </div>

            </div>
            {/* PAGINATION FOOTER */}
            <div className="px-5 py-4 border-t border-[#E8EDF2] flex flex-col lg:flex-row items-center justify-between gap-4">

                {/* RECORD INFO */}
                <p className="text-xs text-[#8490A0]">
                    Showing{" "}
                    {filteredItems.length === 0 ? 0 : startIndex + 1}
                    {" - "}
                    {Math.min(endIndex, filteredItems.length)}
                    {" of "}
                    {filteredItems.length} Items
                </p>

                {/* ROWS PER PAGE */}
                <div className="flex items-center gap-2">

                    <span className="text-xs text-[#8490A0]">
                        Rows per page:
                    </span>

                    <select
                        value={itemsPerPage}
                        onChange={(e) => {
                            setItemsPerPage(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                        className="h-9 px-3 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm outline-none"
                    >
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                        <option value={100}>100</option>
                    </select>

                </div>

                {/* PAGE BUTTONS */}
                <div className="flex items-center gap-2">

                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(1)}
                        className="h-9 px-3 rounded-lg border border-[#DCE3EB] text-sm text-[#203650] disabled:opacity-40"
                    >
                        First
                    </button>

                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className="h-9 px-3 rounded-lg border border-[#DCE3EB] text-sm text-[#203650] disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="text-sm font-bold text-[#203650] min-w-[70px] text-center">
                        {totalPages === 0 ? 0 : currentPage} / {totalPages}
                    </span>

                    <button
                        disabled={currentPage >= totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        className="h-9 px-3 rounded-lg border border-[#DCE3EB] text-sm text-[#203650] disabled:opacity-40"
                    >
                        Next
                    </button>

                    <button
                        disabled={currentPage >= totalPages}
                        onClick={() => setCurrentPage(totalPages)}
                        className="h-9 px-3 rounded-lg border border-[#DCE3EB] text-sm text-[#203650] disabled:opacity-40"
                    >
                        Last
                    </button>

                </div>

            </div>

            {/* ADD / EDIT MODAL */}
            {showModal && (

                <div className="fixed inset-0 z-50 bg-[#101D30]/60 backdrop-blur-sm flex items-center justify-center p-4">

                    <div className="w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

                        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#203650] to-[#101D30] px-6 py-5 flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                <div className="w-10 h-10 rounded-xl bg-[#D6B36A]/15 flex items-center justify-center">
                                    <MdInventory2 className="text-2xl text-[#D6B36A]" />
                                </div>

                                <div>
                                    <h2 className="text-xl text-white font-semibold">
                                        {editingItem ? "Edit Item" : "Add New Item"}
                                    </h2>

                                    <p className="text-xs text-[#C4CFDD]">
                                        Item master information
                                    </p>
                                </div>

                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center"
                            >
                                <MdClose className="text-xl" />
                            </button>

                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-5">

                            {error && (
                                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                                {/* IMAGE */}
                                <div className="md:row-span-2">

                                    <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                        Item Image
                                    </label>

                                    <div
                                        onClick={() => imageInputRef.current?.click()}
                                        className="h-44 rounded-xl border-2 border-dashed border-[#DCE3EB] bg-[#F4F6F9] flex flex-col items-center justify-center cursor-pointer overflow-hidden hover:border-[#C49A52]"
                                    >
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                className="w-full h-full object-contain"
                                            />
                                        ) : (
                                            <>
                                                <MdImage className="text-5xl text-[#B8C3D0]" />
                                                <p className="text-xs text-[#8490A0] mt-2">
                                                    Click to upload image
                                                </p>
                                            </>
                                        )}
                                    </div>

                                    <input
                                        ref={imageInputRef}
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />

                                    <p className="text-[11px] text-[#8490A0] mt-2">
                                        JPG, PNG, WEBP • Max 5 MB
                                    </p>

                                </div>

                                {/* ITEM CODE */}
                                <FormField label="Item Code *">
                                    <input
                                        name="itemcode"
                                        value={formData.itemcode}
                                        onChange={handleChange}
                                        required
                                        maxLength={100}
                                        placeholder="Enter item code"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* DESCRIPTION */}
                                <FormField label="Description">
                                    <input
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        maxLength={255}
                                        placeholder="Enter description"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* SIZE */}
                                <FormField label="Size / Unit">
                                    <input
                                        name="size"
                                        value={formData.size}
                                        onChange={handleChange}
                                        placeholder="Enter size or unit"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* CTNS */}
                                <FormField label="Cartons (CTNS)">
                                    <input
                                        type="number"
                                        name="ctns"
                                        value={formData.ctns}
                                        onChange={handleChange}
                                        min="0"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* PACKING */}
                                <FormField label="Packing">
                                    <input
                                        type="number"
                                        name="packing"
                                        value={formData.packing}
                                        onChange={handleChange}
                                        min="0"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* QTY */}
                                <FormField label="Quantity">
                                    <input
                                        type="number"
                                        name="qty"
                                        value={formData.qty}
                                        onChange={handleChange}
                                        min="0"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* PUR RATE */}
                                <FormField label="Purchase Rate">
                                    <div className="relative">
                                        <MdCurrencyRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#8996A8]" />

                                        <input
                                            type="number"
                                            name="purrate"
                                            value={formData.purrate}
                                            onChange={handleChange}
                                            min="0"
                                            step="0.01"
                                            className={`${inputClass} pl-9`}
                                        />
                                    </div>
                                </FormField>

                                {/* AMOUNT */}
                                <FormField label="Amount">
                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.01"
                                        className={inputClass}
                                    />
                                </FormField>

                                {/* STATUS */}
                                <FormField label="Status">
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className={inputClass}
                                    >
                                        <option value={1}>Active</option>
                                        <option value={0}>Inactive</option>
                                    </select>
                                </FormField>

                            </div>

                            <div className="pt-4 border-t border-[#E8EDF2] flex flex-col-reverse sm:flex-row justify-end gap-3">

                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="h-11 px-6 rounded-lg border border-[#DCE3EB] text-sm font-semibold text-[#526176]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="h-11 px-7 rounded-lg bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60"
                                >
                                    {saving ? "Saving..." : (
                                        <>
                                            <MdCheckCircle className="text-lg" />
                                            {editingItem ? "Update Item" : "Save Item"}
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

            {/* EXCEL IMPORT MODAL */}
            {showImportModal && (

                <div className="fixed inset-0 z-50 bg-[#101D30]/60 backdrop-blur-sm flex items-center justify-center p-4">

                    <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">

                        <div className="bg-gradient-to-r from-[#203650] to-[#101D30] px-6 py-5 flex items-center justify-between">

                            <div className="flex items-center gap-3">
                                <MdUploadFile className="text-3xl text-[#D6B36A]" />

                                <div>
                                    <h2 className="text-xl text-white font-semibold">
                                        Import Items Excel
                                    </h2>

                                    <p className="text-xs text-[#C4CFDD]">
                                        Upload XLSX file with embedded images
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowImportModal(false)}
                                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center"
                            >
                                <MdClose />
                            </button>

                        </div>

                        <form onSubmit={handleImport} className="p-6">

                            {error && (
                                <div className="p-3 mb-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <div
                                onClick={() => excelInputRef.current?.click()}
                                className="border-2 border-dashed border-[#DCE3EB] bg-[#F4F6F9] rounded-xl p-8 text-center cursor-pointer hover:border-[#C49A52]"
                            >
                                <MdCloudUpload className="text-5xl text-[#B88C43] mx-auto" />

                                <p className="text-sm font-semibold text-[#203650] mt-3">
                                    {excelFile ? excelFile.name : "Choose Excel File"}
                                </p>

                                <p className="text-xs text-[#8490A0] mt-1">
                                    Click here to browse .xlsx file
                                </p>

                                <input
                                    ref={excelInputRef}
                                    type="file"
                                    accept=".xlsx"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];

                                        if (file) {
                                            setExcelFile(file);
                                            setError("");
                                        }
                                    }}
                                />
                            </div>

                            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-700">
                                <p className="font-bold mb-1">
                                    Important:
                                </p>

                                <p>
                                    Excel की पहली Row में Headers होने चाहिए।
                                    Duplicate Item Codes Import नहीं होंगे।
                                    Embedded images भी Import की जाएंगी।
                                </p>
                            </div>

                            <div className="mt-6 flex justify-end gap-3">

                                <button
                                    type="button"
                                    onClick={() => setShowImportModal(false)}
                                    className="h-11 px-5 rounded-lg border border-[#DCE3EB] text-sm font-semibold"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={importing || !excelFile}
                                    className="h-11 px-6 rounded-lg bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold disabled:opacity-50"
                                >
                                    {importing ? "Importing..." : "Start Import"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

            {/* BARCODE PRINT MODAL */}
            {showBarcodeModal && (

                <div className="fixed inset-0 z-[60] bg-[#101D30]/70 backdrop-blur-sm flex items-center justify-center p-4">

                    <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">

                        <div className="bg-gradient-to-r from-[#203650] to-[#101D30] px-6 py-5 flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                <div className="w-11 h-11 rounded-xl bg-[#D6B36A]/15 flex items-center justify-center">
                                    <MdBarcodeReader className="text-3xl text-[#D6B36A]" />
                                </div>

                                <div>
                                    <h2 className="text-xl text-white font-semibold">
                                        Barcode Printing
                                    </h2>

                                    <p className="text-xs text-[#C4CFDD]">
                                        Generate and print item labels
                                    </p>
                                </div>

                            </div>

                            <button
                                onClick={() => setShowBarcodeModal(false)}
                                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center"
                            >
                                <MdClose className="text-xl" />
                            </button>

                        </div>

                        <div className="p-6 space-y-5">

                            {error && (
                                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <div className="bg-[#F4F6F9] border border-[#E1E7EE] rounded-xl p-4">

                                <p className="text-xs text-[#8490A0]">
                                    Selected Items
                                </p>

                                <h3 className="text-2xl font-bold text-[#203650] mt-1">
                                    {barcodeItems.length}
                                </h3>

                                <div className="mt-3 max-h-28 overflow-y-auto space-y-1">

                                    {barcodeItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="text-xs text-[#43546A] flex justify-between gap-2"
                                        >
                                            <span className="font-bold">
                                                {item.itemcode}
                                            </span>

                                            <span className="truncate">
                                                {item.description}
                                            </span>
                                        </div>
                                    ))}

                                </div>

                            </div>

                            {/* FORMAT */}
                            <div>

                                <label className="block text-sm font-bold text-[#203650] mb-3">
                                    Select Print Format
                                </label>

                                <div className="grid grid-cols-2 gap-3">

                                    <button
                                        type="button"
                                        onClick={() => setBarcodeFormat("label")}
                                        className={`p-4 rounded-xl border-2 text-left transition ${barcodeFormat === "label"
                                            ? "border-[#B88C43] bg-[#FBF7EF]"
                                            : "border-[#E1E7EE] bg-white"
                                            }`}
                                    >

                                        <div className="w-14 h-7 border-2 border-[#203650] rounded flex items-center justify-center">
                                            <span className="text-[8px] font-bold">
                                                BARCODE
                                            </span>
                                        </div>

                                        <p className="text-sm font-bold text-[#203650] mt-3">
                                            50mm × 25mm
                                        </p>

                                        <p className="text-xs text-[#8490A0] mt-1">
                                            Individual Label
                                        </p>

                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setBarcodeFormat("a4")}
                                        className={`p-4 rounded-xl border-2 text-left transition ${barcodeFormat === "a4"
                                            ? "border-[#B88C43] bg-[#FBF7EF]"
                                            : "border-[#E1E7EE] bg-white"
                                            }`}
                                    >

                                        <div className="w-10 h-12 border-2 border-[#203650] rounded flex items-center justify-center">
                                            <span className="text-[8px] font-bold text-center">
                                                A4<br />SHEET
                                            </span>
                                        </div>

                                        <p className="text-sm font-bold text-[#203650] mt-3">
                                            A4 Size
                                        </p>

                                        <p className="text-xs text-[#8490A0] mt-1">
                                            Multiple Labels
                                        </p>

                                    </button>

                                </div>

                            </div>

                            {/* COPIES */}
                            <div>

                                <label className="block text-sm font-bold text-[#203650] mb-2">
                                    Copies Per Item
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    max="500"
                                    value={barcodeCopies}
                                    onChange={(e) => setBarcodeCopies(e.target.value)}
                                    className="w-full h-11 px-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm outline-none focus:border-[#C49A52]"
                                />

                                <p className="text-xs text-[#8490A0] mt-2">
                                    Total Labels: {
                                        barcodeItems.length * Number(barcodeCopies || 0)
                                    }
                                </p>

                            </div>

                            {/* BUTTONS */}
                            <div className="pt-4 border-t border-[#E8EDF2] flex justify-end gap-3">

                                <button
                                    onClick={() => setShowBarcodeModal(false)}
                                    className="h-11 px-5 rounded-lg border border-[#DCE3EB] text-sm font-semibold text-[#526176]"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleBarcodePrint}
                                    disabled={printing || !barcodeItems.length}
                                    className="h-11 px-6 rounded-lg bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold flex items-center gap-2 disabled:opacity-50"
                                >
                                    <MdPrint className="text-xl" />
                                    {printing ? "Preparing..." : "Print Barcode"}
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};

// REUSABLE SUMMARY CARD
const SummaryCard = ({ title, value, icon, color = "text-[#B88C43]" }) => (
    <div className="bg-white rounded-2xl p-5 border border-[#E1E7EE] shadow-sm">

        <p className="text-sm text-[#8490A0]">
            {title}
        </p>

        <div className="flex justify-between items-center mt-2">

            <h2 className="text-2xl font-bold text-[#17283F]">
                {value}
            </h2>

            <span className={`text-3xl ${color}`}>
                {icon}
            </span>

        </div>

    </div>
);

// REUSABLE FORM FIELD
const FormField = ({ label, children }) => (
    <div>
        <label className="block text-sm font-semibold text-[#26374B] mb-2">
            {label}
        </label>

        {children}
    </div>
);

const inputClass =
    "w-full h-11 px-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm outline-none focus:border-[#C49A52]";

export default ItemMaster;