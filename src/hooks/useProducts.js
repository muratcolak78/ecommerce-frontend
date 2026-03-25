import { useEffect, useMemo, useState } from "react";
import { fetchProducts } from "../services/productService";

export function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    async function loadProducts() {
        try {
            setLoading(true);
            setError("");
            const list = await fetchProducts();
            setProducts(list);
        } catch (e) {
            setError(String(e));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    const categories = useMemo(() => {
        return [...new Set(products.map((p) => p.category).filter(Boolean))].sort();
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products.filter((p) => {
            const hay = `${p.name || ""} ${p.brand || ""} ${p.category || ""}`.toLowerCase();
            const okQ = !search || hay.includes(search.toLowerCase());
            const okC = !category || p.category === category;
            return okQ && okC;
        });
    }, [products, search, category]);

    return {
        products,
        filteredProducts,
        categories,
        search,
        setSearch,
        category,
        setCategory,
        loading,
        error,
        loadProducts,
    };
}