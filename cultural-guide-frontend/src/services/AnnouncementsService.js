import { API_ORIGIN, authHeaders } from "./apiUtils";

const BASE = `${API_ORIGIN}/api/announcements`;

export async function fetchAnnouncements(country, limit = 50) {
    try {
        const res = await fetch(`${BASE}?country=${encodeURIComponent(country)}&limit=${limit}`);
        return res.ok ? await res.json() : [];
    } catch {
        return [];
    }
}

// Country the logged-in user can post for ("CH", "IT") or null
export async function fetchRefereeCountry() {
    if (!localStorage.getItem("jwt")) return null;
    try {
        const res = await fetch(`${BASE}/me`, { headers: authHeaders() });
        if (!res.ok) return null;
        const body = await res.json();
        return body.refereeCountry || null;
    } catch {
        return null;
    }
}

// Throws an Error with an HTTP status on failure, so the UI can explain it
export async function createAnnouncement(announcement) {
    const res = await fetch(BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify(announcement),
    });
    if (!res.ok) {
        const err = new Error(`HTTP ${res.status}`);
        err.status = res.status;
        throw err;
    }
    return res.json();
}

export async function deleteAnnouncement(id) {
    const res = await fetch(`${BASE}/${id}`, { method: "DELETE", headers: authHeaders() });
    if (!res.ok) {
        const err = new Error(`HTTP ${res.status}`);
        err.status = res.status;
        throw err;
    }
}
