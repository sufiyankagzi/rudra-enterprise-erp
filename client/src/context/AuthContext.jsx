import { createContext, useContext, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("rudra_user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("rudra_token") || null;
    });

    const [loading, setLoading] = useState(false);

    // LOGIN
    const login = async (username, password) => {
        try {
            setLoading(true);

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

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            localStorage.setItem("rudra_token", data.token);
            localStorage.setItem("rudra_user", JSON.stringify(data.user));

            setToken(data.token);
            setUser(data.user);

            return {
                success: true,
                user: data.user,
            };

        } catch (error) {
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

// CUSTOM HOOK
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};