import React, { useState } from "react";
import Modal from "../common/Modal";

export default function AuthModal({ open, onClose, onLogin, onRegister }) {
    const [registerForm, setRegisterForm] = useState({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
    });

    const [loginForm, setLoginForm] = useState({
        email: "",
        password: "",
    });

    return (
        <Modal open={open} onClose={onClose}>
            <div className="modalTop">
                <div className="modal-heading">Account</div>
                <button className="close" onClick={onClose}>Close</button>
            </div>

            <div className="two-cols">
                <div className="sectionCard">
                    <div className="sectionTitle">Register</div>

                    <input className="input full" placeholder="Email"
                        value={registerForm.email}
                        onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                    />
                    <input className="input full" type="password" placeholder="Password"
                        value={registerForm.password}
                        onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                    />
                    <input className="input full" placeholder="First name"
                        value={registerForm.firstName}
                        onChange={(e) => setRegisterForm({ ...registerForm, firstName: e.target.value })}
                    />
                    <input className="input full" placeholder="Last name"
                        value={registerForm.lastName}
                        onChange={(e) => setRegisterForm({ ...registerForm, lastName: e.target.value })}
                    />

                    <button className="btn full" onClick={() => onRegister(registerForm)}>
                        Create account
                    </button>
                </div>

                <div className="sectionCard">
                    <div className="sectionTitle">Login</div>

                    <input className="input full" placeholder="Email"
                        value={loginForm.email}
                        onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    />
                    <input className="input full" type="password" placeholder="Password"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    />

                    <button className="btn full" onClick={() => onLogin(loginForm)}>
                        Login
                    </button>
                </div>
            </div>
        </Modal>
    );
}