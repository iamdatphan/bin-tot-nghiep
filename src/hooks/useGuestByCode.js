import { useEffect, useMemo, useState } from "react";

import { isSupabaseConfigured } from "../lib/supabase";
import { fetchGuestByCode, markGuestViewed, normalizeGuestCode } from "../services/guests";
import { getCachedGuestByCode } from "../utils/guestStorage";

export function useGuestByCode(rawCode) {
    const normalizedCode = normalizeGuestCode(rawCode);

    const cachedGuest = useMemo(
        () => (normalizedCode ? getCachedGuestByCode(normalizedCode) : null),
        [normalizedCode],
    );

    const [state, setState] = useState({
        resolvedCode: "",
        status: "idle",
        guest: null,
        source: "none",
        error: null,
    });

    useEffect(() => {
        if (!normalizedCode || cachedGuest || !isSupabaseConfigured) {
            return undefined;
        }

        const controller = new AbortController();

        fetchGuestByCode(rawCode, { signal: controller.signal }).then((result) => {
            if (controller.signal.aborted || result.aborted) {
                return;
            }

            if (result.guest) {
                setState({
                    resolvedCode: normalizedCode,
                    status: "found",
                    guest: result.guest,
                    source: result.source,
                    error: null,
                });
                if (result.source === "supabase") {
                    void markGuestViewed(result.guest);
                }
                return;
            }

            setState({
                resolvedCode: normalizedCode,
                status: "not-found",
                guest: null,
                source: result.source,
                error: result.error,
            });
        });

        return () => {
            controller.abort();
        };
    }, [rawCode, normalizedCode, cachedGuest]);

    if (!normalizedCode) {
        return { status: "idle", guest: null, source: "none", error: null };
    }

    if (cachedGuest) {
        return { status: "found", guest: cachedGuest, source: "cache", error: null };
    }

    if (!isSupabaseConfigured) {
        return { status: "not-found", guest: null, source: "unconfigured", error: null };
    }

    if (state.resolvedCode !== normalizedCode) {
        return { status: "loading", guest: null, source: "supabase", error: null };
    }

    return {
        status: state.status,
        guest: state.guest,
        source: state.source,
        error: state.error,
    };
}
