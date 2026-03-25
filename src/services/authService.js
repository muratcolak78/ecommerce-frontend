import { API } from "../app/config";

export async function registerUser(payload) {
    const res = await fetch(API.auth.register, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const txt = await res.text();
        throw new Error(`Register failed: HTTP ${res.status} - ${txt}`);
    }

    return await res.json();
}

export async function loginUser(payload) {
    const res = await fetch(API.auth.login, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const txt = await res.text();
        throw new Error(`Login failed: HTTP ${res.status} - ${txt}`);
    }

    return await res.json();
}