import React from "react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onDetail, onAddToCart }) {
    if (!products.length) {
        return <div className="state">No products found.</div>;
    }

    return (
        <div className="grid">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDetail={onDetail}
                    onAddToCart={onAddToCart}
                />
            ))}
        </div>
    );
}