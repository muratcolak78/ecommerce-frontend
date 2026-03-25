export const GATEWAY = "http://localhost:8080";

export const API = {
    auth: {
        register: `${GATEWAY}/api/ecommerce/user/register`,
        login: `${GATEWAY}/api/ecommerce/user/login`,
    },
    product: {
        list: `${GATEWAY}/api/product`,
    },
    cart: {
        list: `${GATEWAY}/api/ecommerce/cart/items`,
        add: `${GATEWAY}/api/ecommerce/cart/items`,
        clear: `${GATEWAY}/api/ecommerce/cart/clear`,
        deleteById: (productId) =>
            `${GATEWAY}/api/ecommerce/cart/deleteById/${productId}`,
        update: (productId) =>
            `${GATEWAY}/api/ecommerce/cart/items/${productId}`,
    },
    order: {
        checkout: `${GATEWAY}/api/ecommerce/order/checkout`,
        list: `${GATEWAY}/api/ecommerce/order/orders`,
        detail: (orderId) => `${GATEWAY}/api/ecommerce/order/order/${orderId}`,
    },
    payment: {
        start: `${GATEWAY}/api/ecommerce/payment/start`,
    },
    warehouse: {
        ships: `${GATEWAY}/api/ecommerce/shipping/ships`,
    },
};