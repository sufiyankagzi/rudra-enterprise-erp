import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const ProtectedRoute = ({ allowedRoles }) => {
    const { isAuthenticated, user } = useAuth();

    // Check Login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Check User Role
    if (
        allowedRoles &&
        !allowedRoles.includes(user?.role?.toLowerCase())
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;