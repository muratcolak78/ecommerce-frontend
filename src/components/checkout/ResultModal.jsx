import React from "react";
import Modal from "../common/Modal";

export default function ResultModal({ open, onClose, title, text }) {
    return (
        <Modal open={open} onClose={onClose}>
            <div className="modalTop">
                <div className="modal-heading">{title}</div>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            <div className="pill">{text}</div>

            <div className="actionsRow">
                <button className="btn accent" onClick={onClose}>OK</button>
            </div>
        </Modal>
    );
}