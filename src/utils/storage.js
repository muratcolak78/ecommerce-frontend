import { parseJwt } from "./jwt";

const TOKEN_KEY = "ecom_access_token";
const USER_KEY = "ecom_user";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
    localStorage.removeItem(TOKEN_KEY);
}

export function getUser() {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
}

export function setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearUser() {
    localStorage.removeItem(USER_KEY);
}

export function getAddressStorageKey() {
    const token = getToken();
    if (!token) return "ecom_delivery_address__guest";

    const payload = parseJwt(token);
    const userId = payload?.userId || payload?.sub || "unknown";
    return `ecom_delivery_address__${userId}`;
}

export function getSavedAddress() {
    const raw = localStorage.getItem(getAddressStorageKey());
    return raw ? JSON.parse(raw) : null;
}

export function setSavedAddress(address) {
    localStorage.setItem(getAddressStorageKey(), JSON.stringify(address));
}

export function clearSavedAddress() {
    localStorage.removeItem(getAddressStorageKey());
}