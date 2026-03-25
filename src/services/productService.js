import { API } from "../app/config";

export async function fetchProducts() {
    const res = await fetch(API.product.list);

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
}