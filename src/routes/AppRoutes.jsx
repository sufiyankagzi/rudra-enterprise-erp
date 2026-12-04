
import { Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/Dashboard";

import ProtectedRoute from "../components/common/ProtectedRoute";
import MainLayout from "../layouts/MainLayout";

function AppRoutes() {
    const { isAuthenticated } = useAuth();

    return (
        <Routes>

            {/* PUBLIC ROUTE */}

            <Route
                path="/login"
                element={
                    isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <Login />
                }
            />


            {/* PROTECTED ROUTES */}

            <Route element={<ProtectedRoute />}>

                <Route element={<MainLayout />}>

                    {/* Dashboard */}

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />


                    {/* Masters */}

                    <Route
                        path="/masters/customers"
                        element={<h1>Customer Master</h1>}
                    />

                    <Route
                        path="/masters/products"
                        element={<h1>Product Catalogue</h1>}
                    />

                    <Route
                        path="/masters/suppliers"
                        element={<h1>Supplier Master</h1>}
                    />

                    <Route
                        path="/masters/factories"
                        element={<h1>Factory Master</h1>}
                    />

                </Route>

            </Route>


            {/* DEFAULT ROUTE */}

            <Route
                path="/"
                element={
                    <Navigate
                        to={isAuthenticated ? "/dashboard" : "/login"}
                        replace
                    />
                }
            />

            {/* 404 ROUTE */}

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}

export default AppRoutes;
