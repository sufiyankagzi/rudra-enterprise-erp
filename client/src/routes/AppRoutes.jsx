import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";

import Login from "../pages/auth/Login";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import Unauthorized from "../pages/Unauthorized";
import Dashboard from "../pages/Dashboard";
import UserMaster from "../pages/masters/UserMaster";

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