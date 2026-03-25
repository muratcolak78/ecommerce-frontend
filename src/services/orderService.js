import { API } from "../app/config";

export async function checkoutOrder(token, deliveryAddress) {
    const res = await fetch(API.order.checkout, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ deliveryAddress }),
    });

    if (!res.ok) {
        const txt = await res.text();
        throw new Error(`Checkout failed: HTTP ${res.status} - ${txt}`);
    }

    return await res.json();
}

export async function fetchOrders(token) {
    const res = await fetch(API.order.list, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error(`Orders failed: HTTP ${res.status}`);
    }

    return await res.json();
}

export async function fetchOrderDetail(token, orderId) {
    const res = await fetch(API.order.detail(orderId), {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error(`Order detail failed: HTTP ${res.status}`);
    }

    return await res.json();
}