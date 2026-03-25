import { API } from "../app/config";

export async function fetchWarehouseShips() {
    const res = await fetch(API.warehouse.ships);

    if (!res.ok) {
        throw new Error(`Warehouse failed: HTTP ${res.status}`);
    }

    return await res.json();
}