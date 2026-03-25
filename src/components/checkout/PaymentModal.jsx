import React from "react";
import Modal from "../common/Modal";
import { fmtPrice } from "../../utils/format";

export default function PaymentModal({
    open,
    onClose,
    orderId,
    total,
    paymentMethod,
    setPaymentMethod,
    onPayNow,
    loading,
}) {
    return (
        <Modal open={open} onClose={onClose}>
            <div className="modalTop">
                <div className="modal-heading">Payment</div>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            <div className="pill">
                Order: <b>{orderId}</b> · Total: <b>{fmtPrice(total)}</b>
            </div>

            <div className="payMethods">
                <label className="pill">
                    <input
                        type="radio"
                        name="payMethod"
                        value="PAYPAL"
                        checked={paymentMethod === "PAYPAL"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    PayPal
                </label>

                <label className="pill">
                    <input
                        type="radio"
                        name="payMethod"
                        value="CREDIT_CARD"
                        checked={paymentMethod === "CREDIT_CARD"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    Credit Card
                </label>
            </div>

            <div className="actionsRow">
                <button className="btn accent" disabled={!paymentMethod || loading} onClick={onPayNow}>
                    Pay now
                </button>
                {loading && <span className="pill">Processing payment...</span>}
            </div>
        </Modal>
    );
}