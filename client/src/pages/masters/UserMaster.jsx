import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/useAuth";

import {
    MdAdd,
    MdSearch,
    MdEdit,
    MdPeople,
    MdClose,
    MdRefresh,
    MdVisibility,
    MdVisibilityOff,
    MdPerson,
    MdEmail,
    MdLock,
    MdShield,
    MdCheckCircle,
    MdCancel,
    MdAccessTime,
} from "react-icons/md";

const API_URL = import.meta.env.VITE_API_URL;

const INITIAL_FORM = {
    full_name: "",
    username: "",
    email: "",
    password: "",
    role: "staff",
    status: 1,
};

const UserMaster = () => {
    const { user, token } = useAuth();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState(INITIAL_FORM);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const API_BASE = API_URL?.replace(/\/+$/, "");

    // API REQUEST HELPER
    const apiRequest = async (endpoint, options = {}) => {
        if (!API_BASE) {
            throw new Error("API URL is missing. Check your .env file.");
        }

        if (!token) {
            throw new Error("Session expired. Please login again.");
        }

        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                ...options.headers,
            },
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok || data.success === false) {
            throw new Error(data.message || "Something went wrong.");
        }

        return data;
    };

    // GET USERS
    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await apiRequest("/api/users");

            setUsers(Array.isArray(data.users) ? data.users : []);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) {
            fetchUsers();
        } else {
            setLoading(false);
            setError("Please login to access User Master.");
        }
    }, [token]);

    // SEARCH FILTER
    const filteredUsers = useMemo(() => {
        const value = search.toLowerCase().trim();

        if (!value) return users;

        return users.filter((item) =>
            [
                item.full_name,
                item.username,
                item.email,
                item.role,
            ].some((field) =>
                String(field || "").toLowerCase().includes(value)
            )
        );
    }, [users, search]);

    // COUNTS
    const activeUsers = users.filter(
        (item) => Number(item.status) === 1
    ).length;

    const inactiveUsers = users.length - activeUsers;

    // OPEN ADD MODAL
    const handleAdd = () => {
        setEditingUser(null);
        setFormData(INITIAL_FORM);
        setError("");
        setSuccess("");
        setShowPassword(false);
        setShowModal(true);
    };

    // OPEN EDIT MODAL
    const handleEdit = (item) => {
        setEditingUser(item);

        setFormData({
            full_name: item.full_name || "",
            username: item.username || "",
            email: item.email || "",
            password: "",
            role: item.role || "staff",
            status: Number(item.status),
        });

        setError("");
        setSuccess("");
        setShowPassword(false);
        setShowModal(true);
    };

    // INPUT CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // SAVE USER
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const full_name = formData.full_name.trim();
        const username = formData.username.trim();
        const email = formData.email.trim();

        if (!full_name || !username) {
            setError("Full Name and Username are required.");
            return;
        }

        if (!editingUser && !formData.password) {
            setError("Password is required for a new user.");
            return;
        }

        if (formData.password && formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        const payload = {
            full_name,
            username,
            email: email || null,
            role: formData.role,
            status: Number(formData.status),
        };

        if (formData.password) {
            payload.password = formData.password;
        }

        try {
            setSaving(true);

            if (editingUser) {
                await apiRequest(`/api/users/${editingUser.id}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                });

                setSuccess("User updated successfully.");
            } else {
                await apiRequest("/api/users", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });

                setSuccess("User created successfully.");
            }

            setShowModal(false);
            setFormData(INITIAL_FORM);

            await fetchUsers();

        } catch (err) {
            setError(err.message);
        } finally {
            setSaving(false);
        }
    };

    // ACTIVE / INACTIVE
    const handleStatusToggle = async (item) => {
        const newStatus = Number(item.status) === 1 ? 0 : 1;

        if (
            String(user?.id) === String(item.id) &&
            newStatus === 0
        ) {
            setError("You cannot deactivate your own account.");
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to ${
                newStatus === 1 ? "activate" : "deactivate"
            } ${item.full_name}?`
        );

        if (!confirmed) return;

        try {
            setError("");
            setSuccess("");

            await apiRequest(`/api/users/${item.id}`, {
                method: "PUT",
                body: JSON.stringify({
                    full_name: item.full_name,
                    username: item.username,
                    email: item.email || null,
                    role: item.role,
                    status: newStatus,
                }),
            });

            setSuccess(
                newStatus === 1
                    ? "User activated successfully."
                    : "User deactivated successfully."
            );

            await fetchUsers();

        } catch (err) {
            setError(err.message);
        }
    };

    // DATE FORMAT
    const formatDate = (date) => {
        if (!date) return "Never";

        const parsed = new Date(date);

        if (Number.isNaN(parsed.getTime())) return "Never";

        return parsed.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const roleStyle = (role) => {
        switch (role?.toLowerCase()) {
            case "admin":
                return "bg-[#C49A52]/15 text-[#A4772F]";

            case "manager":
                return "bg-blue-100 text-blue-700";

            default:
                return "bg-slate-100 text-slate-600";
        }
    };

    return (
        <div className="min-h-screen bg-[#E9EEF4] p-4 sm:p-6">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#203650] flex items-center justify-center shadow-md">
                            <MdPeople className="text-2xl text-[#D6B36A]" />
                        </div>

                        <div>
                            <h1
                                className="text-3xl text-[#17283F]"
                                style={{ fontFamily: "'Bellefair', serif" }}
                            >
                                User Master
                            </h1>

                            <p className="text-sm text-[#8490A0]">
                                Manage users, roles and access permissions
                            </p>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleAdd}
                    className="h-11 px-5 rounded-xl bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#C49A52]/20 hover:-translate-y-0.5 transition"
                >
                    <MdAdd className="text-xl" />
                    Add New User
                </button>

            </div>

            {/* ALERTS */}
            {error && !showModal && (
                <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-center justify-between gap-3">
                    <span>{error}</span>
                    <button onClick={() => setError("")}>
                        <MdClose className="text-lg" />
                    </button>
                </div>
            )}

            {success && (
                <div className="mb-4 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm flex items-center justify-between gap-3">
                    <span>{success}</span>
                    <button onClick={() => setSuccess("")}>
                        <MdClose className="text-lg" />
                    </button>
                </div>
            )}

            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                <div className="bg-white rounded-2xl p-5 border border-[#E1E7EE] shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-[#8490A0]">
                                Total Users
                            </p>
                            <h2 className="text-3xl font-bold text-[#17283F] mt-2">
                                {users.length}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl bg-[#203650] flex items-center justify-center">
                            <MdPeople className="text-2xl text-[#D6B36A]" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-[#E1E7EE] shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-[#8490A0]">
                                Active Users
                            </p>
                            <h2 className="text-3xl font-bold text-green-600 mt-2">
                                {activeUsers}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                            <MdCheckCircle className="text-2xl text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-5 border border-[#E1E7EE] shadow-sm">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-[#8490A0]">
                                Inactive Users
                            </p>
                            <h2 className="text-3xl font-bold text-red-500 mt-2">
                                {inactiveUsers}
                            </h2>
                        </div>

                        <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                            <MdCancel className="text-2xl text-red-500" />
                        </div>
                    </div>
                </div>

            </div>

            {/* USER TABLE */}
            <div className="bg-white rounded-2xl border border-[#E1E7EE] shadow-sm overflow-hidden">

                {/* TABLE HEADER */}
                <div className="p-4 sm:p-5 border-b border-[#E8EDF2] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">

                    <div>
                        <h2 className="text-lg font-bold text-[#17283F]">
                            User List
                        </h2>

                        <p className="text-xs text-[#8490A0] mt-1">
                            {filteredUsers.length} users found
                        </p>
                    </div>

                    <div className="flex gap-2">

                        <div className="relative flex-1 sm:w-72">
                            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search users..."
                                className="w-full h-10 pl-10 pr-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52] focus:ring-2 focus:ring-[#C49A52]/10"
                            />
                        </div>

                        <button
                            onClick={fetchUsers}
                            disabled={loading}
                            title="Refresh"
                            className="w-10 h-10 rounded-lg border border-[#DCE3EB] flex items-center justify-center text-[#203650] hover:bg-[#F4F6F9]"
                        >
                            <MdRefresh className={`text-xl ${loading ? "animate-spin" : ""}`} />
                        </button>

                    </div>

                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[850px] text-left">

                        <thead className="bg-[#F4F6F9]">
                            <tr className="text-xs uppercase tracking-wider text-[#8490A0]">
                                <th className="px-5 py-4">User</th>
                                <th className="px-5 py-4">Username</th>
                                <th className="px-5 py-4">Role</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4">Last Login</th>
                                <th className="px-5 py-4">Created</th>
                                <th className="px-5 py-4 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#EDF0F4]">

                            {loading ? (

                                <tr>
                                    <td colSpan="7" className="py-16 text-center">
                                        <div className="w-9 h-9 mx-auto border-4 border-[#E5D6B8] border-t-[#B88C43] rounded-full animate-spin" />
                                        <p className="mt-3 text-sm text-[#8490A0]">
                                            Loading users...
                                        </p>
                                    </td>
                                </tr>

                            ) : filteredUsers.length === 0 ? (

                                <tr>
                                    <td colSpan="7" className="py-16 text-center">
                                        <MdPeople className="text-5xl text-[#C7CFD9] mx-auto" />
                                        <p className="mt-3 text-sm font-semibold text-[#17283F]">
                                            No users found
                                        </p>
                                        <p className="text-xs text-[#8490A0] mt-1">
                                            Try another search or add a new user.
                                        </p>
                                    </td>
                                </tr>

                            ) : (

                                filteredUsers.map((item) => (

                                    <tr
                                        key={item.id}
                                        className="hover:bg-[#FAFBFC] transition"
                                    >

                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-full bg-[#203650] text-[#D6B36A] flex items-center justify-center font-bold">
                                                    {item.full_name?.charAt(0)?.toUpperCase() || "U"}
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold text-[#17283F]">
                                                        {item.full_name}
                                                    </p>

                                                    <p className="text-xs text-[#8490A0]">
                                                        ID: {item.id}
                                                    </p>
                                                </div>

                                            </div>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="text-sm text-[#43546A]">
                                                {item.username}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize ${roleStyle(item.role)}`}>
                                                {item.role}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            {Number(item.status) === 1 ? (
                                                <span className="flex items-center gap-1.5 text-xs font-semibold text-green-600">
                                                    <MdCheckCircle className="text-base" />
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1.5 text-xs font-semibold text-red-500">
                                                    <MdCancel className="text-base" />
                                                    Inactive
                                                </span>
                                            )}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="text-xs text-[#8490A0]">
                                                {formatDate(item.last_login)}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="text-xs text-[#8490A0]">
                                                {formatDate(item.created_at)}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex items-center justify-center gap-2">

                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    title="Edit User"
                                                    className="w-9 h-9 rounded-lg bg-[#203650]/10 text-[#203650] flex items-center justify-center hover:bg-[#203650] hover:text-white transition"
                                                >
                                                    <MdEdit className="text-lg" />
                                                </button>

                                                <button
                                                    onClick={() => handleStatusToggle(item)}
                                                    title={
                                                        Number(item.status) === 1
                                                            ? "Deactivate User"
                                                            : "Activate User"
                                                    }
                                                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                                                        Number(item.status) === 1
                                                            ? "bg-red-50 text-red-500 hover:bg-red-500 hover:text-white"
                                                            : "bg-green-50 text-green-600 hover:bg-green-600 hover:text-white"
                                                    }`}
                                                >
                                                    {Number(item.status) === 1
                                                        ? <MdCancel className="text-lg" />
                                                        : <MdCheckCircle className="text-lg" />
                                                    }
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                {/* TABLE FOOTER */}
                <div className="px-5 py-4 border-t border-[#E8EDF2] flex flex-col sm:flex-row justify-between gap-2">
                    <p className="text-xs text-[#8490A0]">
                        Showing {filteredUsers.length} of {users.length} users
                    </p>

                    <p className="text-xs text-[#8490A0]">
                        RUDRA ERP • User Management
                    </p>
                </div>

            </div>

            {/* ADD / EDIT MODAL */}
            {showModal && (

                <div className="fixed inset-0 z-50 bg-[#101D30]/60 backdrop-blur-sm flex items-center justify-center p-4">

                    <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

                        {/* MODAL HEADER */}
                        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#203650] to-[#101D30] px-6 py-5 flex items-center justify-between">

                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#D6B36A]/15 flex items-center justify-center">
                                    <MdPerson className="text-2xl text-[#D6B36A]" />
                                </div>

                                <div>
                                    <h2 className="text-xl text-white font-semibold">
                                        {editingUser ? "Edit User" : "Add New User"}
                                    </h2>

                                    <p className="text-xs text-[#C4CFDD]">
                                        User account information
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setShowModal(false)}
                                className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-white/20"
                            >
                                <MdClose className="text-xl" />
                            </button>

                        </div>

                        {/* FORM */}
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">

                            {error && (
                                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            {/* FULL NAME */}
                            <div>
                                <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                    Full Name <span className="text-red-500">*</span>
                                </label>

                                <div className="relative">
                                    <MdPerson className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                                    <input
                                        type="text"
                                        name="full_name"
                                        value={formData.full_name}
                                        onChange={handleChange}
                                        placeholder="Enter full name"
                                        required
                                        maxLength={150}
                                        className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52] focus:bg-white"
                                    />
                                </div>
                            </div>

                            {/* USERNAME */}
                            <div>
                                <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                    Username <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Enter username"
                                    required
                                    maxLength={100}
                                    autoComplete="off"
                                    className="w-full h-11 px-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52] focus:bg-white"
                                />
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter email address"
                                        maxLength={150}
                                        className="w-full h-11 pl-10 pr-4 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52] focus:bg-white"
                                    />
                                </div>
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                    Password {editingUser ? (
                                        <span className="font-normal text-[#8490A0]">
                                            (Leave blank to keep current password)
                                        </span>
                                    ) : (
                                        <span className="text-red-500">*</span>
                                    )}
                                </label>

                                <div className="relative">
                                    <MdLock className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]" />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder={editingUser ? "Enter new password" : "Enter password"}
                                        required={!editingUser}
                                        minLength={8}
                                        autoComplete="new-password"
                                        className="w-full h-11 pl-10 pr-11 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52] focus:bg-white"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-xl text-[#8996A8]"
                                    >
                                        {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                                    </button>
                                </div>

                                <p className="text-[11px] text-[#8490A0] mt-1">
                                    Minimum 8 characters.
                                </p>
                            </div>

                            {/* ROLE AND STATUS */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                        <MdShield className="inline text-lg mr-1 text-[#B88C43]" />
                                        User Role
                                    </label>

                                    <select
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        className="w-full h-11 px-3 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52]"
                                    >
                                        <option value="admin">Admin</option>
                                        <option value="manager">Manager</option>
                                        <option value="staff">Staff</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[#26374B] mb-2">
                                        Account Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full h-11 px-3 rounded-lg border border-[#DCE3EB] bg-[#F4F6F9] text-sm text-[#17283F] outline-none focus:border-[#C49A52]"
                                    >
                                        <option value={1}>Active</option>
                                        <option value={0}>Inactive</option>
                                    </select>
                                </div>

                            </div>

                            {/* BUTTONS */}
                            <div className="pt-4 flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-[#E8EDF2]">

                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="h-11 px-6 rounded-lg border border-[#DCE3EB] text-sm font-semibold text-[#526176] hover:bg-[#F4F6F9]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="h-11 px-7 rounded-lg bg-gradient-to-r from-[#CDA75F] to-[#B88C43] text-white text-sm font-bold shadow-md hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                                >
                                    {saving ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <MdCheckCircle className="text-lg" />
                                            {editingUser ? "Update User" : "Save User"}
                                        </>
                                    )}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
};

export default UserMaster;