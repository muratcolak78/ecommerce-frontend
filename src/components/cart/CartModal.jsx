import React from "react";
import Modal from "../common/Modal";
import { fmtPrice, safeText } from "../../utils/format";

export default function CartModal({
    open,
    onClose,
    items,
    total,
    onClear,
    onCheckout,
    onRemove,
    onChangeQuantity,
}) {
    return (
        <Modal open={open} onClose={onClose}>
            <div className="modalTop">
                <div className="modal-heading">Your Cart</div>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            <div className="listArea">
                {!items.length ? (
                    <div className="state">Cart is empty.</div>
                ) : (
                    items.map((it) => (
                        <div className="cartRow" key={it.productId}>
                            <div>
                                <div className="strong">{safeText(it.productName, "Unknown")}</div>
                                <div className="muted small">
                                    {fmtPrice(it.priceSnapshot)} · ProductId: {it.productId}
                                </div>
                            </div>

                            <div className="rowActions">
                                <button className="btn" onClick={() => onChangeQuantity(it.productId, "DECREMENT")}>−</button>
                                <span className="pill">{it.quantity}</span>
                                <button className="btn" onClick={() => onChangeQuantity(it.productId, "INCREMENT")}>+</button>
                                <button className="btn" onClick={() => onRemove(it.productId)}>Remove</button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div className="actionsRow">
                <button className="btn" onClick={onClear}>Clear cart</button>
                <button className="btn accent" onClick={onCheckout}>Checkout</button>
                <div className="pill">Total: {fmtPrice(total)}</div>
            </div>
        </Modal>
    );
}