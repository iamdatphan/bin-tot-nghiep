import { useEffect, useState } from "react";
import { ScrollProgress, ScrollProgressProvider } from "@animate-ui/react/primitives/scroll-progress";
import { useLocation, useNavigate, useSearchParams } from "react-router";

import { CeremonyDetails } from "../components/CeremonyDetails";
import { GraduationHero } from "../components/GraduationHero";
import { useGuestByCode } from "../hooks/useGuestByCode";
import { normalizeGuestCode } from "../services/guests";
import { getSavedGuest, saveGuest } from "../utils/guestStorage";

export function HomePage() {
    const location = useLocation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [activeGuest, setActiveGuest] = useState(() => getSavedGuest());

    const hasGuestParam = searchParams.has("k");
    const guestCode = searchParams.get("k");
    const normalizedCode = normalizeGuestCode(guestCode);
    const hasGuestCode = Boolean(normalizedCode);

    const { status, guest } = useGuestByCode(guestCode);
    const isGuestLoading = hasGuestCode && status === "loading";
    const displayedGuest = hasGuestCode ? guest : activeGuest;

    useEffect(() => {
        if (!hasGuestParam) {
            return;
        }
        if (hasGuestCode && (status === "loading" || status === "idle")) {
            return;
        }

        if (hasGuestCode && status === "found" && guest) {
            saveGuest(guest, normalizedCode);
            setActiveGuest(guest);
        }

        const nextParams = new URLSearchParams(location.search);
        if (nextParams.has("k")) {
            nextParams.delete("k");
            const nextSearch = nextParams.toString();
            navigate(
                {
                    pathname: location.pathname,
                    search: nextSearch ? `?${nextSearch}` : "",
                    hash: location.hash,
                },
                { replace: true },
            );
        }
    }, [
        hasGuestParam,
        hasGuestCode,
        normalizedCode,
        status,
        guest,
        location.pathname,
        location.search,
        location.hash,
        navigate,
    ]);

    useEffect(() => {
        const previousTitle = document.title;
        if (displayedGuest?.name) {
            document.title = `Thư mời ${displayedGuest.name} dự lễ tốt nghiệp của Trọng Nguyên`;
        }
        return () => {
            document.title = previousTitle;
        };
    }, [displayedGuest?.name]);

    return (
        <ScrollProgressProvider global>
            <ScrollProgress mode="scaleX" className="scroll-progress-bar" aria-hidden="true" />
            <main>
                <GraduationHero />
                <CeremonyDetails guest={displayedGuest} isLoading={isGuestLoading} />
            </main>
        </ScrollProgressProvider>
    );
}
