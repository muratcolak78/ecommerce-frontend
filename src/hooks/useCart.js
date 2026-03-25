import { useState } from "react";
import {
    addToCart,
    clearCart,
    deleteCartItem,
    fetchCartItems,
    updateCartItem,
} from "../services/cartService";

export function useCart(token) {
    const [cartItems, setCartItems] = useState([]);
    const [error, setError] = useState("");

    async function refreshCart() {
        if (!token) {
            setCartItems([]);
            return;
        }

        try {
            setError("");
            const items = await fetchCartItems(token);
            setCartItems(items);
        } catch (e) {
            setError(String(e));
        }
    }

    async function add(productId) {
        await addToCart(token, Number(productId), 1);
        await refreshCart();
    }

    async function clear() {
        await clearCart(token);
        await refreshCart();
    }

    async function remove(productId) {
        await deleteCartItem(token, Number(productId));
        await refreshCart();
    }

    async function changeQuantity(productId, action) {
        await updateCartItem(token, Number(productId), action);
        await refreshCart();
    }

    const total = cartItems.reduce(
        (sum, item) => sum + Number(item.priceSnapshot) * Number(item.quantity),
        0
    );

    const count = cartItems.reduce((sum, item) => sum + Number(item.quantity), 0);

    return {
        cartItems,
        total,
        count,
        error,
        refreshCart,
        add,
        clear,
        remove,
        changeQuantity,
    };
}