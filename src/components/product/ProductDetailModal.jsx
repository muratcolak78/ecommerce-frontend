import React from "react";
import Modal from "../common/Modal";
import { GATEWAY } from "../../app/config";
import { buildImageUrl, fmtPrice, safeText } from "../../utils/format";

export default function ProductDetailModal({ open, onClose, product }) {
    if (!product) return null;

    const imageUrl = buildImageUrl(GATEWAY, product.imageUrl);

    return (
        <Modal open={open} onClose={onClose} className="detailModal">
            <div className="modal">
                <div className="modal-img">
                    <img src={imageUrl} alt={safeText(product.name, "Product")} />
                </div>

                <div className="modal-body">
                    <p className="modal-title">{safeText(product.name, "Product")}</p>

                    <div className="row">
                        <span className="tag">{safeText(product.category, "UNKNOWN")}</span>
                        <span className="price">{fmtPrice(product.price)}</span>
                    </div>

                    <p className="muted">
                        {safeText(product.description, "No description available.")}
                    </p>

                    <div className="kv">
                        <div className="muted">Brand</div><div>{safeText(product.brand, "-")}</div>
                        <div className="muted">Stock</div><div>{safeText(product.stock, "-")}</div>
                        <div className="muted">Created</div><div>{safeText(product.createdAt, "-")}</div>
                        <div className="muted">ID</div><div>{safeText(product.id, "-")}</div>
                    </div>

                    <div className="modal-actions">
                        <button className="close" onClick={onClose}>Close</button>
                        <a className="close accent" href={imageUrl} target="_blank" rel="noreferrer">
                            Open image
                        </a>
                    </div>
                </div>
            </div>
        </Modal>
    );
}