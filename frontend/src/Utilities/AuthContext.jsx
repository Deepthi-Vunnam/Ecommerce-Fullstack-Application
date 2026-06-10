/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import api from "../api/api";
import { CLEARCART } from "../Redux/Cart/CartSlice";

const AUTH_STORAGE_KEY = "producthubUser";
const AuthContext = createContext(null);

const readStoredUser = () => {
    try {
        return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) || "null");
    } catch {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const dispatch = useDispatch();
    const [user, setUser] = useState(readStoredUser);
    const [authChecked] = useState(true);

    const saveUser = useCallback((nextUser) => {
        setUser(nextUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
    }, []);

    const clearUser = useCallback(() => {
        setUser(null);
        localStorage.removeItem(AUTH_STORAGE_KEY);
        dispatch(CLEARCART());
    }, [dispatch]);

    const refreshUser = useCallback(async () => {
        try {
            const { data } = await api.get("/auth/me");
            saveUser(data.user);
            return data.user;
        } catch {
            clearUser();
            return null;
        }
    }, [clearUser, saveUser]);

    const login = useCallback((nextUser) => {
        saveUser(nextUser);
    }, [saveUser]);

    const logout = useCallback(async () => {
        try {
            await api.post("/auth/logout");
        } finally {
            clearUser();
        }
    }, [clearUser]);

    useEffect(() => {
        const storedUser = readStoredUser();

        if (storedUser) {
            const timer = setTimeout(() => {
                refreshUser();
            }, 0);

            return () => clearTimeout(timer);
        }
    }, [refreshUser]);

    const value = useMemo(
        () => ({
            user,
            authChecked,
            isAuthenticated: Boolean(user),
            login,
            logout,
            refreshUser,
        }),
        [user, authChecked, login, logout, refreshUser]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
};
