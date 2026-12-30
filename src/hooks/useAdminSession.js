import { useEffect, useState } from "react";

import { isSupabaseConfigured } from "../lib/supabase";
import { getAdminSession, onAdminAuthStateChange } from "../services/admin";

export function useAdminSession() {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(isSupabaseConfigured);

    useEffect(() => {
        if (!isSupabaseConfigured) {
            return undefined;
        }

        let active = true;

        getAdminSession().then(({ session: initialSession }) => {
            if (!active) {
                return;
            }
            setSession(initialSession);
            setLoading(false);
        });

        const unsubscribe = onAdminAuthStateChange((nextSession) => {
            if (!active) {
                return;
            }
            setSession(nextSession);
            setLoading(false);
        });

        return () => {
            active = false;
            unsubscribe();
        };
    }, []);

    return { session, loading };
}
