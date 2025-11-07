/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";
export const ChatBotContext = createContext(null);

const baseUrl = "http://localhost:8000";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing token on mount
    useEffect(() => {
        const token = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");
        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const register = async (username, classes, interest, password) => {
        const response = await fetch(`${baseUrl}/api/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, classes, interest, password })
        });
        console.log(response);

        if (!response.ok) {
            throw new Error("Failed to register");
        }

        const data = await response.json();
        setUser(data.user);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        return data;
    };

    const login = async (username, password) => {
        const response = await fetch(`${baseUrl}/api/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });
        if (!response.ok) {
            throw new Error("Failed to login");
        }

        const data = await response.json();
        setUser(data.user);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        return data;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    const promptUser = async (prompt) => {
        const token = localStorage.getItem("token");
        const response = await fetch(`${baseUrl}/api/user/prompt`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ prompt })
        });
        if (!response.ok) {
            throw new Error("Failed to get prompt response");
        }

        const data = await response.json();


        return data;
    };

    return (
        <ChatBotContext.Provider value={{ user, register, login, logout, promptUser, loading }}>
            {children}
        </ChatBotContext.Provider>
    );
};

export default ChatBotContext;