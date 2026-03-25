import { useState } from "react";
import { loginUser, registerUser } from "../services/authService";
import {
    clearSavedAddress,
    clearToken,
    clearUser,
    getToken,
    getUser,
    setToken,
    setUser,
} from "../utils/storage";

export function useAuth() {
    const [token, setTokenState] = useState(getToken());
    const [user, setUserState] = useState(getUser());

    async function login(payload) {
        const data = await loginUser(payload);

        if (data?.accessToken) {
            setToken(data.accessToken);
            setTokenState(data.accessToken);
        }

        const authUser = { email: data.email, role: data.role };
        setUser(authUser);
        setUserState(authUser);

        return data;
    }

    async function register(payload) {
        const data = await registerUser(payload);

        if (data?.accessToken) {
            setToken(data.accessToken);
            setTokenState(data.accessToken);
        }

        const authUser = { email: data.email, role: data.role };
        setUser(authUser);
        setUserState(authUser);

        return data;
    }

    function logout() {
        clearToken();
        clearUser();
        clearSavedAddress();
        setTokenState(null);
        setUserState(null);
    }

    return {
        token,
        user,
        isAuthenticated: !!token,
        login,
        register,
        logout,
    };
}