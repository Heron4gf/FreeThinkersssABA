import { getAuthenticFallbackImage } from "./imageResolver";

// Backend origin. Empty = same origin: in development the CRA proxy (package.json "proxy")
// forwards /api to the backend, in Docker nginx does.
export const API_ORIGIN = (process.env.REACT_APP_API_URL || "").replace(/\/$/, "");
export const API_BASE_URL = `${API_ORIGIN}/api/eppoiapi`;

// The content API speaks it / de / en; other UI languages (fr) get English content
export const contentLanguage = (lang) => {
    const code = (lang || "en").slice(0, 2).toLowerCase();
    return ["it", "de", "en"].includes(code) ? code : "en";
};

// Authorization header for endpoints that need the logged-in user
export const authHeaders = () => {
    const token = localStorage.getItem("jwt");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const cleanMunicipalityName = (municipality) => {
    if (!municipality) return "Olten";
    return municipality
        .replace(/^Com[m]?une\s+(di|de)\s+/i, "")
        .replace(/^Gemeinde\s+/i, "")
        .replace(/\s*\([A-Z]{2}\)$/, "")
        .trim() || municipality;
};

export const fetchCategoryCards = async (endpoint, municipality, language = "en", defaultType = "Punto di Interesse") => {
    if (!municipality) {
        return [];
    }

    const cleanCity = cleanMunicipalityName(municipality);
    const country = localStorage.getItem("cultural_guide_country") || "";

    try {
        const countryParam = country ? `&country=${encodeURIComponent(country)}` : "";
        const url = `${API_BASE_URL}/${endpoint}?municipality=${encodeURIComponent(cleanCity)}&language=${encodeURIComponent(contentLanguage(language))}${countryParam}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "accept": "application/json",
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            console.warn(`HTTP ${response.status} fetching ${endpoint} for ${cleanCity}`);
            return [];
        }

        const data = await response.json();
        const items = Array.isArray(data) ? data : (data?.items || []);

        return items.map((item, idx) => {
            let img = item.imagePath || item.image || item.primaryImage;
            if (img && img.startsWith('/')) {
                img = `${API_ORIGIN}${img}`;
            }

            const title = item.entityName || item.title || item.name || "Attrazione Culturale";
            const authenticImg = (!img || img.includes("photo-1568084680786-a84f91d1153c"))
                ? getAuthenticFallbackImage(title, cleanCity, country, idx)
                : img;

            return {
                id: item.entityId || item.id || `poi-${Math.random().toString(36).substring(2, 9)}`,
                type: item.badgeText || item.type || defaultType,
                image: authenticImg,
                title: title,
                description: item.description || item.badgeText || "",
                location: item.address || item.location || `${cleanCity}`,
                openingHours: item.openingHours || null,
                latitude: item.latitude ?? null,
                longitude: item.longitude ?? null,
            };
        });
    } catch (err) {
        console.warn(`Error fetching ${endpoint} for ${cleanCity}:`, err);
        return [];
    }
};
