import React from "react";
import Modal from "../common/Modal";
import { fmtPrice, safeText } from "../../utils/format";

export default function OrdersModal({
    open,
    onClose,
    orders,
    expandedItems,
    onToggleDetails,
    onPay,
}) {
    return (
        <Modal open={open} onClose={onClose}>
            <div className="modalTop">
                <div className="modal-heading">My Orders</div>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            <div className="listArea">
                {!orders.length ? (
                    <div className="state">No orders yet.</div>
                ) : (
                    orders.map((o) => (
                        <div className="orderBlock" key={o.orderId}>
                            <div className="orderTop">
                                <div className="strong">
                                    Order #{o.orderId} <span className="pill">{o.status}</span>
                                </div>
                                <div className="pill">{fmtPrice(o.totalAmount)}</div>
                            </div>

                            <div className="orderBottom">
                                <div className="muted">Items: {(o.items || []).length}</div>

                                <div className="rowActions">
                                    {o.status === "CREATED" && (
                                        <button className="btn accent" onClick={() => onPay(o)}>
                                            Pay
                                        </button>
                                    )}
                                    <button className="btn" onClick={() => onToggleDetails(o.orderId)}>
                                        {expandedItems[o.orderId] ? "Hide" : "Details"}
                                    </button>
                                </div>
                            </div>

                            {expandedItems[o.orderId] && (
                                <div className="detailsBox">
                                    {expandedItems[o.orderId].map((it, idx) => (
                                        <div className="detailRow" key={idx}>
                                            <div>
                                                <div className="strong">{safeText(it.productName, "Unknown")}</div>
                                                <div className="muted small">
                                                    {fmtPrice(it.unitPrice)} × {it.quantity}
                                                </div>
                                            </div>

                                            <div className="pill">
                                                {fmtPrice(Number(it.unitPrice) * Number(it.quantity))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </Modal>
    );
}