import { useState } from "react";
import {
    checkoutOrder,
    fetchOrderDetail,
    fetchOrders,
} from "../services/orderService";
import { startPayment } from "../services/paymentService";

export function useOrders(token) {
    const [orders, setOrders] = useState([]);
    const [expandedItems, setExpandedItems] = useState({});
    const [error, setError] = useState("");

    async function refreshOrders() {
        if (!token) {
            setOrders([]);
            return;
        }

        try {
            setError("");
            const data = await fetchOrders(token);
            setOrders(data);
        } catch (e) {
            setError(String(e));
        }
    }

    async function createOrder(address) {
        return await checkoutOrder(token, address);
    }

    async function toggleOrderDetails(orderId) {
        if (expandedItems[orderId]) {
            const clone = { ...expandedItems };
            delete clone[orderId];
            setExpandedItems(clone);
            return;
        }

        const items = await fetchOrderDetail(token, orderId);
        setExpandedItems((prev) => ({
            ...prev,
            [orderId]: items,
        }));
    }

    async function pay(orderId, paymentMethode) {
        await startPayment(token, orderId, paymentMethode);
    }

    async function findOrderById(orderId) {
        const all = await fetchOrders(token);
        return all.find((o) => Number(o.orderId) === Number(orderId));
    }

    async function waitForFinalStatus(orderId, timeoutMs = 15000) {
        const start = Date.now();

        while (Date.now() - start < timeoutMs) {
            const updated = await findOrderById(orderId);
            if (updated && (updated.status === "PAID" || updated.status === "FAILED")) {
                return updated;
            }

            await new Promise((r) => setTimeout(r, 1000));
        }

        return null;
    }

    return {
        orders,
        expandedItems,
        error,
        refreshOrders,
        createOrder,
        toggleOrderDetails,
        pay,
        findOrderById,
        waitForFinalStatus,
    };
}