import React, { useEffect, useState } from "react";
import Header from "../components/layout/Header";
import ProductGrid from "../components/product/ProductGrid";
import ProductDetailModal from "../components/product/ProductDetailModal";
import AuthModal from "../components/auth/AuthModal";
import CartModal from "../components/cart/CartModal";
import OrdersModal from "../components/order/OrdersModal";
import AddressModal from "../components/checkout/AddressModal";
import PaymentModal from "../components/checkout/PaymentModal";
import ResultModal from "../components/checkout/ResultModal";
import WarehouseModal from "../components/warehouse/WarehouseModal";

import { useAuth } from "../hooks/useAuth";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";
import { useOrders } from "../hooks/useOrders";
import { getSavedAddress, setSavedAddress } from "../utils/storage";
import { validateAddress } from "../validators/addressValidator";
import { fetchWarehouseShips } from "../services/warehouseService";

export default function HomePage() {
    const auth = useAuth();
    const products = useProducts();
    const cart = useCart(auth.token);
    const orders = useOrders(auth.token);

    const [selectedProduct, setSelectedProduct] = useState(null);

    const [authOpen, setAuthOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [ordersOpen, setOrdersOpen] = useState(false);
    const [addressOpen, setAddressOpen] = useState(false);
    const [paymentOpen, setPaymentOpen] = useState(false);
    const [resultOpen, setResultOpen] = useState(false);
    const [warehouseOpen, setWarehouseOpen] = useState(false);

    const [addressForm, setAddressForm] = useState(
        getSavedAddress() || {
            fullName: "",
            street: "",
            zip: "",
            city: "",
            country: "",
            email: "",
            phone: "",
        }
    );

    const [paymentMethod, setPaymentMethod] = useState("");
    const [currentOrder, setCurrentOrder] = useState(null);
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [warehouseItems, setWarehouseItems] = useState([]);
    const [resultData, setResultData] = useState({ title: "", text: "" });

    useEffect(() => {
        if (auth.token) {
            cart.refreshCart();
            orders.refreshOrders();
        }
    }, [auth.token]);

    async function handleAddToCart(productId) {
        if (!auth.token) {
            alert("Please login first.");
            return;
        }

        await cart.add(productId);
    }

    async function handleCheckout() {
        if (!auth.token) {
            alert("Please login first.");
            return;
        }

        await cart.refreshCart();
        if (!cart.cartItems.length) {
            alert("Cart is empty.");
            return;
        }

        setAddressForm(getSavedAddress() || addressForm);
        setAddressOpen(true);
    }

    async function handleCreateOrder() {
        const err = validateAddress(addressForm);
        if (err) {
            alert(err);
            return;
        }

        setSavedAddress(addressForm);

        const created = await orders.createOrder(addressForm);
        await cart.refreshCart();
        await orders.refreshOrders();

        const fullOrder = await orders.findOrderById(created.orderId);
        setCurrentOrder(fullOrder || { orderId: created.orderId, totalAmount: 0 });

        setAddressOpen(false);
        setCartOpen(false);
        setPaymentOpen(true);
    }

    async function handlePayNow() {
        if (!currentOrder) return;

        try {
            setPaymentLoading(true);

            await orders.pay(currentOrder.orderId, paymentMethod);
            const updated = await orders.waitForFinalStatus(currentOrder.orderId);

            await orders.refreshOrders();

            if (updated?.status === "PAID") {
                setResultData({
                    title: "✅ Payment successful",
                    text: `Payment received. OrderId: ${updated.orderId}`,
                });
            } else {
                setResultData({
                    title: "❌ Payment failed",
                    text: `Payment failed. OrderId: ${currentOrder.orderId}`,
                });
            }

            setPaymentOpen(false);
            setResultOpen(true);
        } finally {
            setPaymentLoading(false);
        }
    }

    async function handleWarehouseOpen() {
        const data = await fetchWarehouseShips();
        setWarehouseItems(data);
        setWarehouseOpen(true);
    }

    return (
        <>
            <Header
                user={auth.user}
                cartCount={cart.count}
                ordersCount={orders.orders.length}
                search={products.search}
                setSearch={products.setSearch}
                category={products.category}
                setCategory={products.setCategory}
                categories={products.categories}
                onOpenAuth={() => setAuthOpen(true)}
                onLogout={auth.logout}
                onOpenCart={() => setCartOpen(true)}
                onOpenOrders={() => setOrdersOpen(true)}
                onOpenWarehouse={handleWarehouseOpen}
                onReload={products.loadProducts}
            />

            <main>
                <div className="wrap">
                    <ProductGrid
                        products={products.filteredProducts}
                        onDetail={setSelectedProduct}
                        onAddToCart={handleAddToCart}
                    />
                </div>
            </main>

            <ProductDetailModal
                open={!!selectedProduct}
                onClose={() => setSelectedProduct(null)}
                product={selectedProduct}
            />

            <AuthModal
                open={authOpen}
                onClose={() => setAuthOpen(false)}
                onLogin={async (payload) => {
                    await auth.login(payload);
                    setAuthOpen(false);
                }}
                onRegister={async (payload) => {
                    await auth.register(payload);
                    setAuthOpen(false);
                }}
            />

            <CartModal
                open={cartOpen}
                onClose={() => setCartOpen(false)}
                items={cart.cartItems}
                total={cart.total}
                onClear={cart.clear}
                onCheckout={handleCheckout}
                onRemove={cart.remove}
                onChangeQuantity={cart.changeQuantity}
            />

            <OrdersModal
                open={ordersOpen}
                onClose={() => setOrdersOpen(false)}
                orders={orders.orders}
                expandedItems={orders.expandedItems}
                onToggleDetails={orders.toggleOrderDetails}
                onPay={(order) => {
                    setCurrentOrder(order);
                    setPaymentOpen(true);
                }}
            />

            <AddressModal
                open={addressOpen}
                onClose={() => setAddressOpen(false)}
                form={addressForm}
                setForm={setAddressForm}
                onContinue={handleCreateOrder}
            />

            <PaymentModal
                open={paymentOpen}
                onClose={() => setPaymentOpen(false)}
                orderId={currentOrder?.orderId}
                total={currentOrder?.totalAmount || 0}
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                onPayNow={handlePayNow}
                loading={paymentLoading}
            />

            <ResultModal
                open={resultOpen}
                onClose={() => setResultOpen(false)}
                title={resultData.title}
                text={resultData.text}
            />

            <WarehouseModal
                open={warehouseOpen}
                onClose={() => setWarehouseOpen(false)}
                items={warehouseItems}
            />
        </>
    );
}