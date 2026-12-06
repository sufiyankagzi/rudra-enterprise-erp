import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";

import Login from "../pages/auth/Login";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Unauthorized from "../pages/Unauthorized";
import Dashboard from "../pages/Dashboard";
import UserMaster from "../pages/masters/UserMaster";
import ItemMaster from "../pages/masters/ItemMaster";

const AppRoutes = () => {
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

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />
                        <Route path="/masters/users" element={<UserMaster/>}/>
                        <Route path="/masters/items" element={<ItemMaster/>}/>

                    </Route>
                </Route>

                {/* UNAUTHORIZED */}
                <Route
                    path="/unauthorized"
                    element={<Unauthorized />}
                />

                {/* DEFAULT */}
                <Route
                    path="*"
                    element={<Navigate to="/dashboard" replace />}
                />
                
            </Routes>
        
    );
};

export default AppRoutes;