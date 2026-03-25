import React from "react";
import Modal from "../common/Modal";

export default function WarehouseModal({ open, onClose, items }) {
    return (
        <Modal open={open} onClose={onClose} className="warehousePanel">
            <div className="modalTop">
                <h3>📦 Warehouse – Shipping List</h3>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            {!items.length ? (
                <div className="state">No shipping records found.</div>
            ) : (
                items.map((s, idx) => (
                    <div className="warehouse-card" key={idx}>
                        <div><b>Order:</b> {s.orderId}</div>
                        <div><b>Name:</b> {s.fullName}</div>
                        <div><b>Address:</b> {s.street}, {s.zip} {s.city}, {s.country}</div>
                        <ul>
                            {(s.itemDtoList || []).map((i, iIdx) => (
                                <li key={iIdx}>{i.productName} × {i.quantity}</li>
                            ))}
                        </ul>
                    </div>
                ))
            )}
        </Modal>
    );
}