import React from "react";
import Modal from "../common/Modal";

export default function AddressModal({
    open,
    onClose,
    form,
    setForm,
    onContinue,
}) {
    return (
        <Modal open={open} onClose={onClose}>
            <div className="modalTop">
                <div className="modal-heading">Delivery Address</div>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            <div className="two-cols">
                <div>
                    <input className="input full" placeholder="Full name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                    <input className="input full" placeholder="Street"
                        value={form.street}
                        onChange={(e) => setForm({ ...form, street: e.target.value })}
                    />
                    <input className="input full" placeholder="ZIP"
                        value={form.zip}
                        onChange={(e) => setForm({ ...form, zip: e.target.value })}
                    />
                </div>

                <div>
                    <input className="input full" placeholder="City"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                    />
                    <input className="input full" placeholder="Country"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                    />
                    <input className="input full" placeholder="Email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input className="input full" placeholder="Phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                </div>
            </div>

            <div className="actionsRow">
                <button className="btn accent" onClick={onContinue}>
                    Continue Checkout
                </button>
            </div>
        </Modal>
    );
}