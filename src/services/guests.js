import { isSupabaseConfigured, supabase } from "../lib/supabase";
import { getCachedGuestByCode, saveGuest } from "../utils/guestStorage";

const GUESTS_TABLE = "guests";
const viewedGuestIds = new Set();

export function normalizeGuestCode(rawCode) {
    return typeof rawCode === "string" ? rawCode.trim().toLowerCase() : "";
}

export async function fetchGuestByCode(rawCode, { signal } = {}) {
    const rawTrimmed = typeof rawCode === "string" ? rawCode.trim() : "";
    const normalized = rawTrimmed.toLowerCase();

    if (!normalized) {
        return { guest: null, source: "none", error: null };
    }

    const cached = getCachedGuestByCode(normalized);
    if (cached) {
        return { guest: cached, source: "cache", error: null };
    }

    if (!isSupabaseConfigured || !supabase) {
        const stale = getCachedGuestByCode(normalized, { allowExpired: true });
        if (stale) {
            return { guest: stale, source: "cache", error: null };
        }
        return { guest: null, source: "unconfigured", error: null };
    }

    const candidates = rawTrimmed === normalized ? [normalized] : [normalized, rawTrimmed];

    try {
        let query = supabase.from(GUESTS_TABLE).select("*").in("code", candidates).limit(1);

        if (signal && typeof query.abortSignal === "function") {
            query = query.abortSignal(signal);
        }

        const { data, error } = await query.maybeSingle();

        if (signal?.aborted) {
            return { guest: null, source: "supabase", error: null, aborted: true };
        }

        if (error) {
            if (import.meta.env.DEV) {
                console.warn("[guests] Failed to fetch guest by code:", error);
            }
            const stale = getCachedGuestByCode(normalized, { allowExpired: true });
            if (stale) {
                return { guest: stale, source: "cache", error: null };
            }
            return { guest: null, source: "supabase", error };
        }

        if (!data || !data.name) {
            return { guest: null, source: "supabase", error: null };
        }

        const guest = {
            id: data.id,
            code: data.code,
            name: data.name,
            hasViewedColumn: Object.hasOwn(data, "has_viewed"),
            viewedAtColumn: Object.hasOwn(data, "viewed_at"),
        };

        saveGuest(guest, normalized);

        return {
            guest,
            source: "supabase",
            error: null,
        };
    } catch (error) {
        if (signal?.aborted || error?.name === "AbortError") {
            return { guest: null, source: "supabase", error: null, aborted: true };
        }
        if (import.meta.env.DEV) {
            console.warn("[guests] Unexpected error fetching guest by code:", error);
        }
        const stale = getCachedGuestByCode(normalized, { allowExpired: true });
        if (stale) {
            return { guest: stale, source: "cache", error: null };
        }
        return { guest: null, source: "supabase", error };
    }
}

export async function markGuestViewed(guest) {
    if (!isSupabaseConfigured || !supabase || guest?.id == null || viewedGuestIds.has(guest.id)) {
        return;
    }

    const patch = {};
    if (guest.hasViewedColumn) {
        patch.has_viewed = true;
    }
    if (guest.viewedAtColumn) {
        patch.viewed_at = new Date().toISOString();
    }

    if (Object.keys(patch).length === 0) {
        return;
    }

    viewedGuestIds.add(guest.id);

    try {
        const { error } = await supabase.from(GUESTS_TABLE).update(patch).eq("id", guest.id);
        if (error && import.meta.env.DEV) {
            console.warn("[guests] Failed to record guest view:", error);
        }
    } catch (error) {
        if (import.meta.env.DEV) {
            console.warn("[guests] Unexpected error recording guest view:", error);
        }
    }
}
