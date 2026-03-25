import { API } from "../app/config";

export async function fetchCartItems(token) {
    const res = await fetch(API.cart.list, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error(`Cart list failed: HTTP ${res.status}`);
    }

    return await res.json();
}

export async function addToCart(token, productId, quantity = 1) {
    const res = await fetch(API.cart.add, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
    });

    if (!res.ok) {
        throw new Error(`Add to cart failed: HTTP ${res.status}`);
    }

    return await res.json();
}

export async function clearCart(token) {
    const res = await fetch(API.cart.clear, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error(`Clear cart failed: HTTP ${res.status}`);
    }
}

export async function deleteCartItem(token, productId) {
    const res = await fetch(API.cart.deleteById(productId), {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!res.ok) {
        throw new Error(`Delete item failed: HTTP ${res.status}`);
    }
}

export async function updateCartItem(token, productId, updateAction) {
    const res = await fetch(API.cart.update(productId), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ updateAction }),
    });

    if (!res.ok) {
        throw new Error(`Update item failed: HTTP ${res.status}`);
    }

    return await res.json();
}