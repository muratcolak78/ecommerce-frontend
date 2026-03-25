import React from "react";
import { GATEWAY } from "../../app/config";
import { buildImageUrl, fmtPrice, safeText } from "../../utils/format";

export default function ProductCard({ product, onDetail, onAddToCart }) {
    return (
        <div className="card" onClick={() => onDetail(product)}>
            <div className="imgwrap">
                <img
                    src={buildImageUrl(GATEWAY, product.imageUrl)}
                    alt={safeText(product.name, "Product")}
                />
            </div>

            <div className="body">
                <div className="name">{safeText(product.name, "Unnamed product")}</div>

                <div className="row">
                    <span className="tag">{safeText(product.category, "UNKNOWN")}</span>
                    <span className="price">{fmtPrice(product.price)}</span>
                </div>

                <div className="row">
                    <span>Stock: <b>{safeText(product.stock, "-")}</b></span>
                    <span className="muted">{safeText(product.brand, "")}</span>
                </div>

                <button
                    className="btn accent"
                    onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product.id);
                    }}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}