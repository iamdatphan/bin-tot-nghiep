export const GUEST_STORAGE_KEY = "bin-tot-nghiep:guest";
export const GUEST_CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function getLocalStorage() {
    if (typeof window === "undefined") {
        return null;
    }
    try {
        return window.localStorage ?? null;
    } catch {
        return null;
    }
}

function normalizeEntry(entry, { allowExpired = false } = {}) {
    if (!entry || typeof entry !== "object" || typeof entry.name !== "string" || !entry.name.trim()) {
        return null;
    }
    const isExpired = typeof entry.cachedAt === "number" && Date.now() - entry.cachedAt > GUEST_CACHE_TTL_MS;
    if (isExpired && !allowExpired) {
        return null;
    }
    return {
        id: entry.id ?? null,
        code: typeof entry.code === "string" && entry.code.trim() ? entry.code.trim().toLowerCase() : null,
        name: entry.name.trim(),
    };
}

function readStoredGuest({ allowExpired = false } = {}) {
    const storage = getLocalStorage();
    if (!storage) {
        return null;
    }

    try {
        const raw = storage.getItem(GUEST_STORAGE_KEY);
        if (!raw) {
            return null;
        }
        return normalizeEntry(JSON.parse(raw), { allowExpired });
    } catch {
        return null;
    }
}

export function getSavedGuest({ allowExpired = false } = {}) {
    return readStoredGuest({ allowExpired });
}

export function getCachedGuestByCode(rawCode, { allowExpired = false } = {}) {
    const code = typeof rawCode === "string" ? rawCode.trim().toLowerCase() : "";
    if (!code) {
        return null;
    }

    const guest = readStoredGuest({ allowExpired });
    if (!guest?.code || guest.code !== code) {
        return null;
    }
    return guest;
}

export function saveGuest(guest, fallbackCode) {
    if (!guest || typeof guest.name !== "string" || !guest.name.trim()) {
        return;
    }

    const storage = getLocalStorage();
    if (!storage) {
        return;
    }

    const rawCode = typeof guest.code === "string" && guest.code.trim() ? guest.code : fallbackCode;
    const normalizedCode = typeof rawCode === "string" ? rawCode.trim().toLowerCase() : "";

    const record = {
        id: guest.id ?? null,
        code: normalizedCode || null,
        name: guest.name.trim(),
        cachedAt: Date.now(),
    };

    try {
        storage.setItem(GUEST_STORAGE_KEY, JSON.stringify(record));
    } catch {
        // Ignore quota/storage access errors so invitation rendering is never blocked.
    }
}
