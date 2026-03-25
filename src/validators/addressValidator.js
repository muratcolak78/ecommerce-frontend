export function validateAddress(addr) {
    if (!addr.fullName) return "Full name is required";
    if (!addr.street) return "Street is required";
    if (!addr.zip) return "ZIP is required";
    if (!addr.city) return "City is required";
    if (!addr.country) return "Country is required";
    if (!addr.email) return "Email is required";

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr.email);
    if (!emailOk) return "Email format is invalid";

    return null;
}