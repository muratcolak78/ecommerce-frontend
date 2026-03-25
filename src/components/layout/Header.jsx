import React from "react";

export default function Header({
    user,
    cartCount,
    ordersCount,
    search,
    setSearch,
    category,
    setCategory,
    categories,
    onOpenAuth,
    onLogout,
    onOpenCart,
    onOpenOrders,
    onOpenWarehouse,
    onReload,
}) {
    return (
        <header>
            <div className="wrap">
                <div className="topbar">
                    <div className="brand">
                        <div className="logo"></div>
                        <div>
                            <div>E-Commerce Demo</div>
                            <div className="subtitle">React Modular Structure</div>
                        </div>
                    </div>

                    <div className="controls">
                        <span className="pill">
                            {user ? `👤 ${user.email} (${user.role})` : "Not logged in"}
                        </span>

                        <button className="btn" onClick={onOpenAuth}>
                            {user ? "Account" : "Register / Login"}
                        </button>

                        {user && (
                            <button className="btn" onClick={onLogout}>
                                Logout
                            </button>
                        )}

                        <button className="btn" onClick={onOpenWarehouse}>
                            🏭 Warehouse
                        </button>

                        <button className="btn" onClick={onOpenCart}>
                            🛒 Cart <span className="pill small-pill">{cartCount}</span>
                        </button>

                        <button className="btn" onClick={onOpenOrders}>
                            📦 Orders <span className="pill small-pill">{ordersCount}</span>
                        </button>

                        <input
                            className="input"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                        />

                        <select
                            className="select"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option value="">All categories</option>
                            {categories.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>

                        <button className="btn" onClick={onReload}>
                            Reload
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}