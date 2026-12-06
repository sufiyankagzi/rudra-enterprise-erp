import { createContext, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export const AuthContext = createContext(null);

// GET SAVED AUTH
const getSavedAuth = () => {
    try {
        const token =
            localStorage.getItem("rudra_token") ||
            sessionStorage.getItem("rudra_token");

        const userData =
            localStorage.getItem("rudra_user") ||
            sessionStorage.getItem("rudra_user");

        return {
            token,
            user: userData ? JSON.parse(userData) : null,
        };

    } catch {
        return {
            token: null,
            user: null,
        };
    }
};

export const AuthProvider = ({ children }) => {

    const savedAuth = getSavedAuth();

    const [user, setUser] = useState(savedAuth.user);
    const [token, setToken] = useState(savedAuth.token);
    const [loading, setLoading] = useState(false);

    // LOGIN
    const login = async (username, password, rememberMe = false) => {

        try {
            setLoading(true);

            if (!API_URL) {
                throw new Error("API URL is missing.");
            }

            const response = await fetch(
                `${API_URL}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        username,
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Login failed.");
            }

            if (!data.token || !data.user) {
                throw new Error("Invalid login response.");
            }

            // CLEAR OLD SESSION
            localStorage.removeItem("rudra_token");
            localStorage.removeItem("rudra_user");

            sessionStorage.removeItem("rudra_token");
            sessionStorage.removeItem("rudra_user");

            // SELECT STORAGE
            const storage = rememberMe
                ? localStorage
                : sessionStorage;

            storage.setItem("rudra_token", data.token);

            storage.setItem(
                "rudra_user",
                JSON.stringify(data.user)
            );

            setToken(data.token);
            setUser(data.user);

            return {
                success: true,
                user: data.user,
            };

        } catch (error) {

            console.error("Login Error:", error);

            return {
                success: false,
                message: error.message,
            };

        } finally {
            setLoading(false);
        }
    };

    // LOGOUT
    const logout = () => {

        localStorage.removeItem("rudra_token");
        localStorage.removeItem("rudra_user");

        sessionStorage.removeItem("rudra_token");
        sessionStorage.removeItem("rudra_user");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: Boolean(token && user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};