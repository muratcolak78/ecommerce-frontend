import React from "react";

export default function Modal({ open, onClose, children, className = "" }) {
    if (!open) return null;

    return (
        <div className="overlay" onClick={onClose}>
            <div className={`modalBox ${className}`} onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}