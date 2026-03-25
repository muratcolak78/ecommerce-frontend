import { API } from "../app/config";

export async function startPayment(token, orderId, paymentMethode) {
    const res = await fetch(API.payment.start, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId, paymentMethode }),
    });

    if (!res.ok) {
        const txt = await res.text();
        throw new Error(`Payment start failed: ${txt}`);
    }

    return await res.json();
}