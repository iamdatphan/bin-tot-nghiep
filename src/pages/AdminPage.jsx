import { addTransitionType, startTransition, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router";

import { AddGuestForm } from "../components/admin/AddGuestForm";
import { AdminHeader } from "../components/admin/AdminHeader";
import { AdminPageOrnaments } from "../components/admin/AdminPageOrnaments";
import { GuestAddedDialog } from "../components/admin/GuestAddedDialog";
import { GuestFilterBar } from "../components/admin/GuestFilterBar";
import { GuestSummaryLedger } from "../components/admin/GuestSummaryLedger";
import { GuestTable } from "../components/admin/GuestTable";
import { Button } from "../components/Button";
import { MortarboardCrest } from "../components/decorations/MortarboardCrest";
import { TransitionLink } from "../components/TransitionLink";
import { useAdminSession } from "../hooks/useAdminSession";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { isSupabaseConfigured } from "../lib/supabase";
import { listGuests, signOutAdmin } from "../services/admin";

export function AdminPage() {
    const navigate = useNavigate();
    const { session, loading: authLoading } = useAdminSession();

    const [guests, setGuests] = useState([]);
    const [guestsLoading, setGuestsLoading] = useState(false);
    const [hasLoadedGuests, setHasLoadedGuests] = useState(false);
    const [guestsError, setGuestsError] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    const [addedGuest, setAddedGuest] = useState(null);
    const [addedDialogOpen, setAddedDialogOpen] = useState(false);

    const [searchQuery, setSearchQuery] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");

    const statusTimerRef = useRef(null);
    const signingOutRef = useRef(false);

    const announce = useCallback((message) => {
        setStatusMessage(message);
        if (statusTimerRef.current !== null) {
            window.clearTimeout(statusTimerRef.current);
        }
        statusTimerRef.current = window.setTimeout(() => {
            setStatusMessage("");
        }, 3000);
    }, []);

    usePageMetadata({
        title: "Quản lý khách mời · Trọng Nguyên Tốt Nghiệp",
        description: "Trang quản trị danh sách khách mời và liên kết thiệp mời Lễ Tốt Nghiệp Phạm Trọng Nguyên — 2027.",
        robots: "noindex, nofollow, noarchive",
        url: "https://bintotnghiep.vercel.app/admin",
    });

    useEffect(() => {
        return () => {
            if (statusTimerRef.current !== null) {
                window.clearTimeout(statusTimerRef.current);
            }
        };
    }, []);

    const refreshGuests = useCallback(async () => {
        setGuestsLoading(true);
        setGuestsError("");
        const { guests: rows, error } = await listGuests();
        if (error) {
            setGuestsError(error.message);
        } else {
            setGuests(rows);
        }
        setGuestsLoading(false);
        setHasLoadedGuests(true);
    }, []);

    useEffect(() => {
        if (session) {
            void refreshGuests();
        }
    }, [session, refreshGuests]);

    const summary = useMemo(() => {
        const total = guests.length;
        const viewed = guests.filter((g) => Boolean(g.has_viewed)).length;
        const viewedPercent = total > 0 ? Math.round((viewed / total) * 100) : 0;
        return { total, viewed, viewedPercent };
    }, [guests]);

    const filteredGuests = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return guests.filter((guest) => {
            if (filterStatus === "viewed" && !guest.has_viewed) {
                return false;
            }
            if (filterStatus === "unviewed" && guest.has_viewed) {
                return false;
            }
            if (!query) {
                return true;
            }
            const nameMatch = String(guest.name ?? "")
                .toLowerCase()
                .includes(query);
            const codeMatch = String(guest.code ?? "")
                .toLowerCase()
                .includes(query);
            return nameMatch || codeMatch;
        });
    }, [guests, searchQuery, filterStatus]);

    async function handleSignOut() {
        signingOutRef.current = true;
        await signOutAdmin();
        setGuests([]);
        setHasLoadedGuests(false);
        startTransition(() => {
            addTransitionType?.("nav-back");
            navigate("/", { replace: true });
        });
    }

    function handleGuestCreated(guest) {
        setGuests((current) => [guest, ...current]);
        setAddedGuest(guest);
        setAddedDialogOpen(true);
        announce(`Đã thêm khách mời ${guest.name}.`);
    }

    function handleGuestUpdated(updated) {
        setGuests((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    }

    function handleGuestDeleted(id) {
        setGuests((current) => current.filter((item) => item.id !== id));
    }

    if (!isSupabaseConfigured) {
        return (
            <div className="flex min-h-[100svh] flex-col items-center justify-center bg-paper px-6 py-12 text-center text-ink">
                <div className="w-full max-w-[28rem] rounded-2xl border border-hairline bg-[#fffdf9]/85 p-8">
                    <h1 className="font-display m-0 text-[1.9rem] font-normal text-ink">Quản lý khách mời</h1>
                    <p className="mt-3 mb-6 text-sm leading-[1.65] text-ink-muted">
                        Chưa cấu hình <code>VITE_SUPABASE_URL</code> và <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>.
                    </p>
                    <Button asChild variant="ghost" size="sm">
                        <TransitionLink to="/" transitionTypes={["nav-back"]}>
                            Trang chủ
                        </TransitionLink>
                    </Button>
                </div>
            </div>
        );
    }

    if (authLoading) {
        return (
            <div className="flex min-h-[100svh] items-center justify-center bg-paper px-6 text-ink">
                <p className="m-0 text-sm text-ink-muted" role="status">
                    Đang kiểm tra phiên đăng nhập...
                </p>
            </div>
        );
    }

    if (!session) {
        return <Navigate to={signingOutRef.current ? "/" : "/dang-nhap"} replace />;
    }

    return (
        <div className="relative min-h-[100svh] overflow-x-clip bg-paper px-5 py-8 text-ink [overflow-anchor:none] sm:px-8 sm:py-12 lg:px-12">
            <AdminPageOrnaments />

            <div className="relative z-10 mx-auto max-w-[66rem]">
                <p className="sr-only" role="status" aria-live="polite">
                    {statusMessage}
                </p>

                <AdminHeader email={session.user?.email} onSignOut={handleSignOut} />
                <GuestSummaryLedger summary={summary} hasLoadedGuests={hasLoadedGuests} />
                <AddGuestForm onGuestCreated={handleGuestCreated} />

                <GuestFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    filterStatus={filterStatus}
                    onFilterChange={setFilterStatus}
                    guestsLoading={guestsLoading}
                    onRefresh={refreshGuests}
                />

                <GuestTable
                    guests={guests}
                    filteredGuests={filteredGuests}
                    guestsLoading={guestsLoading}
                    guestsError={guestsError}
                    filterStatus={filterStatus}
                    searchQuery={searchQuery}
                    onGuestUpdated={handleGuestUpdated}
                    onGuestDeleted={handleGuestDeleted}
                    onGuestsError={setGuestsError}
                    onAnnounce={announce}
                />

                {/* Quiet stationery colophon below the guest ledger */}
                <footer className="mt-10 pt-2 pb-4 text-center" aria-hidden="true">
                    <MortarboardCrest className="mx-auto w-32 opacity-75 sm:w-40" />
                </footer>
            </div>

            <GuestAddedDialog
                open={addedDialogOpen}
                onOpenChange={setAddedDialogOpen}
                guest={addedGuest}
                onCopied={(item) => announce(`Đã copy link mời cho ${item.name}.`)}
            />
        </div>
    );
}

export default AdminPage;
