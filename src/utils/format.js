export function fmtPrice(value) {
    try {
        return new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR",
        }).format(Number(value));
    } catch {
        return `${value} €`;
    }
}

export function safeText(v, fallback = "") {
    return v === null || v === undefined || v === "" ? fallback : String(v);
}

export function buildImageUrl(baseUrl, imageUrl) {
    if (!imageUrl) return "";
    if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
        return imageUrl;
    }
    return `${baseUrl}${imageUrl}`;
}