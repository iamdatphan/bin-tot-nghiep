import { addTransitionType, Fragment, startTransition, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { CopyButton, CopyButtonIcon, useCopyButton } from "@animate-ui/react/primitives/buttons/copy";
import { AutoHeight } from "@animate-ui/react/primitives/effects/auto-height";
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number";
import { Navigate, useNavigate } from "react-router";

import {
    AlertDialog,
    AlertDialogClose,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogPopup,
    AlertDialogTitle,
} from "../components/AlertDialog";
import { Button, buttonClasses } from "../components/Button";
import { BotanicalSprig } from "../components/decorations/BotanicalSprig";
import { CornerFrame, CornerOrnament } from "../components/decorations/CornerFiligree";
import { LaurelBranch } from "../components/decorations/LaurelMedallion";
import { MortarboardCrest } from "../components/decorations/MortarboardCrest";
import { OrnamentalDivider } from "../components/decorations/OrnamentalDivider";
import { StarburstConstellation } from "../components/decorations/StarburstConstellation";
import { WaxSealEmblem } from "../components/decorations/WaxSealEmblem";
import { Copy } from "../components/icons/Copy";
import { House } from "../components/icons/House";
import { LogOut } from "../components/icons/LogOut";
import { Pencil } from "../components/icons/Pencil";
import { RefreshCw } from "../components/icons/RefreshCw";
import { Search } from "../components/icons/Search";
import { Trash2 } from "../components/icons/Trash2";
import { Pill } from "../components/Pill";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/Tooltip";
import { TransitionLink } from "../components/TransitionLink";
import { useAdminSession } from "../hooks/useAdminSession";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { isSupabaseConfigured } from "../lib/supabase";
import {
    buildGuestInviteUrl,
    createGuest,
    deleteGuest,
    listGuests,
    sanitizeGuestCode,
    signOutAdmin,
    suggestGuestCode,
    updateGuest,
} from "../services/admin";

const FILTER_OPTIONS = [
    { id: "all", label: "Tất cả" },
    { id: "viewed", label: "Đã xem" },
    { id: "unviewed", label: "Chưa xem" },
];

function formatViewedAt(isoString) {
    if (!isoString) {
        return "";
    }
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) {
        return "";
    }
    return new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}

const INLINE_INPUT_CLASS = "stationery-input block h-8 min-h-8 py-0 text-sm";

const CHECK_ICON = (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M3.2 8.5l3 3 6.6-6.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

function CopyLinkText() {
    const { copied } = useCopyButton();
    return (
        <span className="inline-grid">
            <span aria-hidden={copied || undefined} className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>
                Copy link mời
            </span>
            <span aria-hidden={!copied || undefined} className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}>
                Đã copy
            </span>
        </span>
    );
}

function GuestCopyLinkButton({ guest, onCopied, variant = "secondary", size = "xs", ...props }) {
    return (
        <AnimateIcon animateOnHover asChild {...props}>
            <CopyButton
                type="button"
                content={buildGuestInviteUrl(guest.code)}
                delay={2200}
                hoverScale={1.03}
                tapScale={0.97}
                onCopiedChange={(copied) => {
                    if (copied) {
                        onCopied(guest);
                    }
                }}
                className={buttonClasses({ variant, size })}
            >
                <CopyButtonIcon
                    className="inline-flex h-3.5 w-3.5 items-center justify-center"
                    icon={<Copy size={14} strokeWidth={1.75} aria-hidden="true" />}
                    copiedIcon={CHECK_ICON}
                />
                <CopyLinkText />
            </CopyButton>
        </AnimateIcon>
    );
}

export function AdminPage() {
    const navigate = useNavigate();
    const { session, loading: authLoading } = useAdminSession();

    // Guest management state
    const [guests, setGuests] = useState([]);
    const [guestsLoading, setGuestsLoading] = useState(false);
    const [hasLoadedGuests, setHasLoadedGuests] = useState(false);
    const [guestsError, setGuestsError] = useState("");
    const [statusMessage, setStatusMessage] = useState("");

    // Add guest form state
    const [newName, setNewName] = useState("");
    const [newCode, setNewCode] = useState("");
    const [codeTouched, setCodeTouched] = useState(false);
    const [addingGuest, setAddingGuest] = useState(false);
    const [addError, setAddError] = useState("");
    const [addedGuest, setAddedGuest] = useState(null);
    const [addedDialogOpen, setAddedDialogOpen] = useState(false);

    // Search & filter state
    const [searchQuery, setSearchQuery] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");

    // Inline row states
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editCode, setEditCode] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);
    const [editError, setEditError] = useState("");
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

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
        return {
            total,
            viewed,
            viewedPercent,
        };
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

    function handleNewNameChange(event) {
        const value = event.target.value;
        setNewName(value);
        if (!codeTouched) {
            setNewCode(suggestGuestCode(value));
        }
        if (addError) {
            setAddError("");
        }
    }

    function handleNewCodeChange(event) {
        setCodeTouched(true);
        setNewCode(sanitizeGuestCode(event.target.value));
        if (addError) {
            setAddError("");
        }
    }

    function handleResetSuggestedCode() {
        setCodeTouched(false);
        setNewCode(suggestGuestCode(newName));
        if (addError) {
            setAddError("");
        }
    }

    async function handleAddGuest(event) {
        event.preventDefault();
        setAddError("");
        setAddingGuest(true);

        const { guest, error } = await createGuest({ name: newName, code: newCode });
        setAddingGuest(false);

        if (error) {
            setAddError(error.message);
            return;
        }

        setGuests((current) => [guest, ...current]);
        setNewName("");
        setNewCode("");
        setCodeTouched(false);
        setAddedGuest(guest);
        setAddedDialogOpen(true);
        announce(`Đã thêm khách mời ${guest.name}.`);
    }

    function startEdit(guest) {
        setConfirmDeleteId(null);
        setEditError("");
        setEditingId(guest.id);
        setEditName(guest.name ?? "");
        setEditCode(guest.code ?? "");
    }

    function cancelEdit() {
        setEditingId(null);
        setEditName("");
        setEditCode("");
        setEditError("");
    }

    async function handleSaveEdit(id) {
        setEditError("");
        setSavingEdit(true);
        const { guest, error } = await updateGuest(id, { name: editName, code: editCode });
        setSavingEdit(false);

        if (error) {
            setEditError(error.message);
            return;
        }

        setGuests((current) => current.map((item) => (item.id === id ? guest : item)));
        setEditingId(null);
        setEditName("");
        setEditCode("");
        announce(`Đã cập nhật khách mời ${guest.name}.`);
    }

    async function handleDeleteGuest(guest) {
        setDeletingId(guest.id);
        setGuestsError("");
        const { error } = await deleteGuest(guest.id);
        setDeletingId(null);

        if (error) {
            setGuestsError(error.message);
            return;
        }

        setGuests((current) => current.filter((item) => item.id !== guest.id));
        setConfirmDeleteId(null);
        announce(`Đã xóa khách mời ${guest.name}.`);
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

    const previewCode = newCode || "ma-khach";
    const previewUrl = buildGuestInviteUrl(previewCode);
    const previewDisplayUrl = previewUrl.replace(/^https?:\/\//, "");

    return (
        <div className="relative min-h-[100svh] overflow-x-clip bg-paper px-5 py-8 text-ink [overflow-anchor:none] sm:px-8 sm:py-12 lg:px-12">
            {/* Subtle page-level stationery ornaments framing the admin folio */}
            <CornerFrame
                inset="inset-2.5 sm:inset-4 lg:inset-6"
                ornamentClassName="h-9 w-9 sm:h-12 sm:w-12 lg:h-16 lg:w-16"
                className="z-0 opacity-45"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-16 right-3 z-0 hidden w-36 -scale-x-100 opacity-40 xl:block 2xl:right-10 2xl:w-48"
            >
                <StarburstConstellation className="w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-56 left-3 z-0 hidden w-36 opacity-40 xl:block 2xl:left-10 2xl:w-48"
            >
                <StarburstConstellation className="w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed bottom-12 left-5 z-0 hidden h-40 w-[4.5rem] opacity-30 2xl:block"
            >
                <BotanicalSprig side="left" className="h-full w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed bottom-16 right-5 z-0 hidden h-36 w-16 rotate-180 opacity-28 2xl:block"
            >
                <BotanicalSprig side="right" className="h-full w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-[48%] right-4 z-0 hidden w-20 -translate-y-1/2 rotate-6 opacity-85 xl:block 2xl:right-12 2xl:w-24"
            >
                <WaxSealEmblem finish="ink" className="w-full" />
            </div>

            <div className="relative z-10 mx-auto max-w-[66rem]">
                <p className="sr-only" role="status" aria-live="polite">
                    {statusMessage}
                </p>

                {/* Editorial masthead header */}
                <header className="flex flex-wrap items-center justify-between gap-4 pb-3">
                    <div className="flex items-center">
                        <AnimateIcon animateOnHover asChild>
                            <TransitionLink
                                to="/"
                                transitionTypes={["nav-back"]}
                                aria-label="Trang chủ"
                                title="Trang chủ"
                                className="mr-3 inline-flex -translate-y-[3px] items-center justify-center rounded-md text-gold-ink transition-colors duration-[160ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                            >
                                <House size={26} strokeWidth={1.6} aria-hidden="true" />
                            </TransitionLink>
                        </AnimateIcon>
                        <span className="mr-4 h-7 w-px -translate-y-[2px] bg-hairline" aria-hidden="true" />
                        <h1 className="font-display m-0 text-[clamp(1.85rem,1.4rem+1.4vw,2.5rem)] leading-none font-normal tracking-[0.015em] text-ink">
                            Quản lý khách mời
                        </h1>
                    </div>

                    <div className="flex w-full flex-wrap items-center justify-between gap-2.5 md:w-auto md:justify-end md:gap-3">
                        {session.user?.email && (
                            <span className="inline-flex min-w-0 max-w-full items-center gap-0.5 text-sm text-ink-muted">
                                <LaurelBranch side="left" className="h-8 w-4 shrink-0 opacity-80" />
                                <span className="truncate">{session.user.email}</span>
                                <LaurelBranch side="right" className="h-8 w-4 shrink-0 opacity-80" />
                            </span>
                        )}
                        <AnimateIcon animateOnHover asChild>
                            <Button variant="ghost" size="sm" onClick={handleSignOut}>
                                <LogOut size={14} strokeWidth={1.75} aria-hidden="true" />
                                <span>Đăng xuất</span>
                            </Button>
                        </AnimateIcon>
                    </div>
                </header>

                {/* Horizontal OrnamentalDivider (Khóa kim cương kép) spanning full content width */}
                <div className="my-1 w-full opacity-90" aria-hidden="true">
                    <OrnamentalDivider variant="diamond" fullWidth ornamentClassName="h-6 w-auto sm:h-7" />
                </div>

                {/* Editorial 3-column summary ledger */}
                <dl className="m-0 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-1.5 py-4 sm:gap-x-5 sm:py-5">
                    <div className="flex flex-col justify-between">
                        <dt className="mb-1.5 flex items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.1em] text-gold-ink uppercase sm:gap-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                            <span>Khách mời</span>
                        </dt>
                        <dd className="font-display ledger-numeral m-0 text-[clamp(1.85rem,1.4rem+1.3vw,2.45rem)] leading-[1.1] text-ink lining-nums tabular-nums">
                            <CountingNumber
                                key={hasLoadedGuests ? "loaded" : "loading"}
                                fromNumber={Math.floor(summary.total / 2)}
                                number={summary.total}
                            />
                        </dd>
                    </div>

                    <div aria-hidden="true" className="flex items-center justify-center">
                        <BotanicalSprig side="left" className="h-12 w-5 opacity-75 sm:h-20 sm:w-9" />
                    </div>

                    <div className="flex flex-col justify-between">
                        <dt className="mb-1.5 flex items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.1em] text-gold-ink uppercase sm:gap-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5f7a5a]" aria-hidden="true" />
                            <span>Đã xem</span>
                        </dt>
                        <dd className="font-display ledger-numeral m-0 text-[clamp(1.85rem,1.4rem+1.3vw,2.45rem)] leading-[1.1] text-ink lining-nums tabular-nums">
                            <CountingNumber
                                key={hasLoadedGuests ? "loaded" : "loading"}
                                fromNumber={Math.floor(summary.viewed / 2)}
                                number={summary.viewed}
                            />
                        </dd>
                    </div>

                    <div aria-hidden="true" className="flex items-center justify-center">
                        <div className="shrink-0 rotate-180">
                            <BotanicalSprig side="right" className="h-12 w-5 opacity-75 sm:h-20 sm:w-9" />
                        </div>
                    </div>

                    <div className="flex flex-col justify-between">
                        <dt className="mb-1.5 flex items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.1em] text-gold-ink uppercase sm:gap-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                            <span>Tỉ lệ xem</span>
                        </dt>
                        <dd className="font-display ledger-numeral m-0 inline-flex items-baseline text-[clamp(1.85rem,1.4rem+1.3vw,2.45rem)] leading-[1.1] text-ink lining-nums tabular-nums">
                            <CountingNumber
                                key={hasLoadedGuests ? "loaded" : "loading"}
                                fromNumber={Math.floor(summary.viewedPercent / 2)}
                                number={summary.viewedPercent}
                            />
                            <span className="ml-0.5 text-[0.72em] text-ink-muted">%</span>
                        </dd>
                    </div>
                </dl>

                {/* Bottom horizontal OrnamentalDivider (Khóa kim cương kép) spanning full content width */}
                <div className="mt-1 mb-7 w-full opacity-90" aria-hidden="true">
                    <OrnamentalDivider variant="diamond" fullWidth ornamentClassName="h-6 w-auto sm:h-7" />
                </div>

                {/* Add guest stationery card */}
                <section
                    aria-labelledby="add-guest-heading"
                    className="relative overflow-hidden rounded-2xl border border-hairline/90 bg-[#fffdf9]/78 p-6 shadow-[0_22px_54px_-42px_rgba(46,43,39,0.22)] sm:p-8"
                >
                    <CornerOrnament
                        position="top-left"
                        className="pointer-events-none absolute top-2 left-2 h-7 w-7 opacity-40"
                    />
                    <CornerOrnament
                        position="bottom-right"
                        className="pointer-events-none absolute right-2 bottom-2 h-7 w-7 opacity-40"
                    />
                    <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                        <h2
                            id="add-guest-heading"
                            className="font-display m-0 text-[clamp(1.45rem,1.2rem+0.7vw,1.8rem)] leading-[1.2] font-normal tracking-[0.015em] text-ink"
                        >
                            Thêm khách mời mới
                        </h2>
                        <p className="m-0 text-sm text-ink-muted">
                            <span className="text-gold-ink">Link mời:</span>{" "}
                            <span className="break-all text-ink tabular-nums">{previewDisplayUrl}</span>
                        </p>
                    </div>

                    <form
                        onSubmit={handleAddGuest}
                        className="grid grid-cols-1 gap-5 sm:grid-cols-[1.45fr_1fr_auto] sm:items-end"
                    >
                        <div>
                            <label
                                htmlFor="new-guest-name"
                                className="mb-1 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                            >
                                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                <span>Tên khách mời</span>
                            </label>
                            <input
                                id="new-guest-name"
                                name="guestName"
                                type="text"
                                required
                                value={newName}
                                onChange={handleNewNameChange}
                                placeholder="VD: Ba Nhân, Mẹ Thảo"
                                className="stationery-input"
                            />
                        </div>

                        <div>
                            <div className="mb-1 flex items-center justify-between gap-2">
                                <label
                                    htmlFor="new-guest-code"
                                    className="flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                                >
                                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                    <span>Mã khách mời</span>
                                </label>
                                {codeTouched && (
                                    <button
                                        type="button"
                                        onClick={handleResetSuggestedCode}
                                        className="cursor-pointer border-0 bg-transparent p-0 text-[0.8rem] text-gold-ink underline decoration-gold underline-offset-2 hover:text-ink"
                                    >
                                        Tự tạo
                                    </button>
                                )}
                            </div>
                            <input
                                id="new-guest-code"
                                name="guestCode"
                                type="text"
                                required
                                spellCheck={false}
                                autoCapitalize="none"
                                value={newCode}
                                onChange={handleNewCodeChange}
                                placeholder="VD: bn, mt"
                                className="stationery-input"
                            />
                        </div>

                        <Button type="submit" variant="primary" size="md" disabled={addingGuest}>
                            {addingGuest ? "Đang thêm..." : "Thêm khách"}
                        </Button>
                    </form>

                    {addError && (
                        <p role="alert" className="mt-4 mb-0 text-sm text-[#8f2d2d]">
                            {addError}
                        </p>
                    )}
                </section>

                {/* Search & filter bar */}
                <div className="mt-9 mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
                    <AnimateIcon animateOnHover animateOnTap asChild>
                        <div className="group relative w-full md:max-w-[17.5rem] lg:max-w-[20rem]">
                            <span
                                className="pointer-events-none absolute inset-y-0 left-0.5 flex items-center text-gold-ink/80 transition-colors duration-[160ms] group-focus-within:text-ink"
                                aria-hidden="true"
                            >
                                <Search size={15} strokeWidth={1.75} />
                            </span>
                            <label htmlFor="guest-search" className="sr-only">
                                Tìm theo tên hoặc mã khách mời
                            </label>
                            <input
                                id="guest-search"
                                type="search"
                                enterKeyHint="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Tìm theo tên hoặc mã..."
                                className="stationery-input pl-6"
                            />
                        </div>
                    </AnimateIcon>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 md:shrink-0 md:flex-nowrap md:justify-end md:gap-3">
                        <div
                            role="radiogroup"
                            aria-label="Lọc theo trạng thái xem"
                            className="inline-flex rounded-full border border-hairline bg-[#fffdf9]/85 p-0.5 shadow-[0_6px_18px_-14px_rgba(46,43,39,0.3)]"
                        >
                            {FILTER_OPTIONS.map((option) => {
                                const selected = filterStatus === option.id;
                                return (
                                    <button
                                        key={option.id}
                                        type="button"
                                        role="radio"
                                        aria-checked={selected}
                                        onClick={() => setFilterStatus(option.id)}
                                        className={
                                            selected
                                                ? "min-h-9 cursor-pointer rounded-full border-0 bg-ink px-3.5 py-1 text-sm text-paper transition-[background-color,color] duration-[160ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                                : "min-h-9 cursor-pointer rounded-full border-0 bg-transparent px-3.5 py-1 text-sm text-ink-muted transition-[background-color,color] duration-[160ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                        }
                                    >
                                        {option.label}
                                    </button>
                                );
                            })}
                        </div>

                        <AnimateIcon
                            animateOnHover
                            animate={guestsLoading ? "rotate" : false}
                            loop={guestsLoading}
                            asChild
                        >
                            <Button variant="secondary" size="sm" onClick={refreshGuests} disabled={guestsLoading}>
                                <RefreshCw size={14} strokeWidth={1.75} aria-hidden="true" />
                                <span>{guestsLoading ? "Đang tải..." : "Làm mới"}</span>
                            </Button>
                        </AnimateIcon>
                    </div>
                </div>

                {guestsError && (
                    <p role="alert" className="mb-4 text-sm text-[#8f2d2d]">
                        {guestsError}
                    </p>
                )}

                {editError && (
                    <p role="alert" className="mb-4 text-sm text-[#8f2d2d]">
                        {editError}
                    </p>
                )}

                {/* Responsive guest table */}
                <TooltipProvider delay={250} closeDelay={0}>
                    <AutoHeight
                        deps={[
                            filteredGuests.length,
                            guestsLoading,
                            filterStatus,
                            searchQuery,
                            editingId,
                            confirmDeleteId,
                        ]}
                        className="rounded-2xl border border-hairline/90 bg-[#fffdf9]/82 shadow-[0_22px_54px_-44px_rgba(46,43,39,0.2)]"
                    >
                        <div
                            tabIndex={0}
                            role="region"
                            aria-labelledby="guests-table-caption"
                            className="admin-table-wrapper"
                        >
                            <table className="admin-guests-table w-full border-collapse text-left text-sm">
                                <caption id="guests-table-caption" className="sr-only">
                                    Danh sách khách mời
                                </caption>
                                <colgroup>
                                    <col />
                                    <col className="w-[7rem] lg:w-[8.5rem]" />
                                    <col className="w-[15rem] lg:w-[16.5rem]" />
                                    <col className="w-[15.5rem]" />
                                </colgroup>
                                <thead className="border-b border-hairline bg-paper-soft/70 text-[0.72rem] tracking-[0.16em] text-gold-ink uppercase">
                                    <tr>
                                        <th scope="col" className="px-5 py-3.5 font-medium">
                                            Khách mời
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 font-medium">
                                            Mã KM
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 font-medium">
                                            Trạng thái
                                        </th>
                                        <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                            Thao tác
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-hairline/80">
                                    {guestsLoading && guests.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-5 py-12 text-center text-ink-muted">
                                                Đang tải danh sách khách mời...
                                            </td>
                                        </tr>
                                    ) : filteredGuests.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-5 py-12 text-center text-ink-muted">
                                                <MortarboardCrest className="mx-auto mb-3 w-28 opacity-65" />
                                                {guests.length === 0
                                                    ? "Chưa có khách mời nào. Hãy thêm khách mời đầu tiên ở trên."
                                                    : "Không tìm thấy khách mời phù hợp."}
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredGuests.map((guest, index) => {
                                            const isEditing = editingId === guest.id;
                                            const isConfirmingDelete = confirmDeleteId === guest.id;
                                            const isDeleting = deletingId === guest.id;

                                            return (
                                                <Fragment key={guest.id}>
                                                    <tr className="transition-colors duration-[150ms] hover:bg-paper-soft/40">
                                                        <th
                                                            scope="row"
                                                            className="px-5 py-4 text-[0.94rem] font-medium text-ink"
                                                        >
                                                            {isEditing ? (
                                                                <input
                                                                    type="text"
                                                                    aria-label="Sửa tên khách mời"
                                                                    value={editName}
                                                                    onChange={(e) => setEditName(e.target.value)}
                                                                    className={INLINE_INPUT_CLASS}
                                                                />
                                                            ) : (
                                                                <span className="flex min-h-8 items-center">
                                                                    {guest.name}
                                                                </span>
                                                            )}
                                                        </th>
                                                        <td
                                                            data-label="Mã KM"
                                                            className="px-5 py-4 text-ink-muted tabular-nums"
                                                        >
                                                            {isEditing ? (
                                                                <input
                                                                    type="text"
                                                                    aria-label="Sửa mã khách mời"
                                                                    spellCheck={false}
                                                                    autoCapitalize="none"
                                                                    value={editCode}
                                                                    onChange={(e) =>
                                                                        setEditCode(sanitizeGuestCode(e.target.value))
                                                                    }
                                                                    className={INLINE_INPUT_CLASS}
                                                                />
                                                            ) : (
                                                                <div className="flex min-h-8 items-center">
                                                                    <Pill
                                                                        href={`/?k=${encodeURIComponent(guest.code)}`}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                    >
                                                                        {guest.code}
                                                                    </Pill>
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td
                                                            data-label="Trạng thái"
                                                            className="px-5 py-4 text-ink-muted tabular-nums"
                                                        >
                                                            {guest.has_viewed ? (
                                                                <span className="inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 whitespace-nowrap sm:justify-start">
                                                                    <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                                                                        <span
                                                                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5f7a5a]"
                                                                            aria-hidden="true"
                                                                        />
                                                                        <span>Đã xem</span>
                                                                    </span>
                                                                    {guest.viewed_at && (
                                                                        <>
                                                                            <span
                                                                                className="text-gold-ink/60"
                                                                                aria-hidden="true"
                                                                            >
                                                                                ·
                                                                            </span>
                                                                            <span className="text-[0.78rem] text-ink-muted">
                                                                                {formatViewedAt(guest.viewed_at)}
                                                                            </span>
                                                                        </>
                                                                    )}
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1.5 text-ink-muted">
                                                                    <span
                                                                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold/80"
                                                                        aria-hidden="true"
                                                                    />
                                                                    <span>Chưa xem</span>
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td data-label="Thao tác" className="px-5 py-4">
                                                            <div className="admin-row-actions flex min-h-8 flex-wrap items-center justify-end gap-1.5 sm:flex-nowrap">
                                                                {isEditing ? (
                                                                    <>
                                                                        <Button
                                                                            variant="primary"
                                                                            size="xs"
                                                                            disabled={savingEdit}
                                                                            onClick={() => handleSaveEdit(guest.id)}
                                                                        >
                                                                            {savingEdit ? "Đang lưu..." : "Lưu"}
                                                                        </Button>
                                                                        <Button
                                                                            variant="secondary"
                                                                            size="xs"
                                                                            disabled={savingEdit}
                                                                            onClick={cancelEdit}
                                                                        >
                                                                            Hủy
                                                                        </Button>
                                                                    </>
                                                                ) : isConfirmingDelete ? (
                                                                    <>
                                                                        <Button
                                                                            variant="danger"
                                                                            size="xs"
                                                                            disabled={isDeleting}
                                                                            onClick={() => handleDeleteGuest(guest)}
                                                                        >
                                                                            {isDeleting
                                                                                ? "Đang xóa..."
                                                                                : "Xác nhận xóa"}
                                                                        </Button>
                                                                        <Button
                                                                            variant="secondary"
                                                                            size="xs"
                                                                            disabled={isDeleting}
                                                                            onClick={() => setConfirmDeleteId(null)}
                                                                        >
                                                                            Hủy
                                                                        </Button>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <Tooltip>
                                                                            <TooltipTrigger
                                                                                render={
                                                                                    <GuestCopyLinkButton
                                                                                        guest={guest}
                                                                                        onCopied={(item) =>
                                                                                            announce(
                                                                                                `Đã copy link mời cho ${item.name}.`,
                                                                                            )
                                                                                        }
                                                                                    />
                                                                                }
                                                                            />
                                                                            <TooltipContent className="tabular-nums">
                                                                                {buildGuestInviteUrl(
                                                                                    guest.code,
                                                                                ).replace(/^https?:\/\//, "")}
                                                                            </TooltipContent>
                                                                        </Tooltip>
                                                                        <Tooltip>
                                                                            <TooltipTrigger
                                                                                render={
                                                                                    <AnimateIcon animateOnHover asChild>
                                                                                        <Button
                                                                                            variant="secondary"
                                                                                            size="icon-xs"
                                                                                            aria-label={`Sửa ${guest.name}`}
                                                                                            onClick={() =>
                                                                                                startEdit(guest)
                                                                                            }
                                                                                        >
                                                                                            <Pencil
                                                                                                size={14}
                                                                                                strokeWidth={1.75}
                                                                                                aria-hidden="true"
                                                                                            />
                                                                                        </Button>
                                                                                    </AnimateIcon>
                                                                                }
                                                                            />
                                                                            <TooltipContent>Sửa</TooltipContent>
                                                                        </Tooltip>
                                                                        <Tooltip>
                                                                            <TooltipTrigger
                                                                                render={
                                                                                    <AnimateIcon animateOnHover asChild>
                                                                                        <Button
                                                                                            variant="danger-outline"
                                                                                            size="icon-xs"
                                                                                            aria-label={`Xóa ${guest.name}`}
                                                                                            onClick={() => {
                                                                                                cancelEdit();
                                                                                                setConfirmDeleteId(
                                                                                                    guest.id,
                                                                                                );
                                                                                            }}
                                                                                        >
                                                                                            <Trash2
                                                                                                size={14}
                                                                                                strokeWidth={1.75}
                                                                                                aria-hidden="true"
                                                                                            />
                                                                                        </Button>
                                                                                    </AnimateIcon>
                                                                                }
                                                                            />
                                                                            <TooltipContent>Xóa</TooltipContent>
                                                                        </Tooltip>
                                                                    </>
                                                                )}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                    {index < filteredGuests.length - 1 && (
                                                        <tr aria-hidden="true" className="admin-guest-separator">
                                                            <td colSpan={4}>
                                                                <div className="flex items-center justify-center">
                                                                    <OrnamentalDivider
                                                                        variant="laurel"
                                                                        className="w-full opacity-85"
                                                                    />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )}
                                                </Fragment>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </AutoHeight>
                </TooltipProvider>

                {/* Quiet stationery colophon below the guest ledger */}
                <footer className="mt-10 pt-2 pb-4 text-center" aria-hidden="true">
                    <MortarboardCrest className="mx-auto w-32 opacity-75 sm:w-40" />
                </footer>
            </div>

            <AlertDialog open={addedDialogOpen} onOpenChange={setAddedDialogOpen}>
                <AlertDialogPopup>
                    {addedGuest && (
                        <>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Đã thêm khách mời</AlertDialogTitle>
                                <AlertDialogDescription>
                                    <strong className="font-medium text-ink">{addedGuest.name}</strong> đã được lưu vào
                                    danh sách.
                                </AlertDialogDescription>
                            </AlertDialogHeader>

                            <div className="mt-4 rounded-xl border border-hairline/90 bg-paper-soft/55 px-3.5 py-2.5">
                                <span className="block text-[0.68rem] font-medium tracking-[0.16em] text-gold-ink uppercase">
                                    Link mời
                                </span>
                                <p className="mt-1 mb-0 break-all text-sm text-ink tabular-nums">
                                    {buildGuestInviteUrl(addedGuest.code).replace(/^https?:\/\//, "")}
                                </p>
                            </div>

                            <AlertDialogFooter>
                                <AlertDialogClose
                                    render={
                                        <Button variant="secondary" size="sm">
                                            Đóng
                                        </Button>
                                    }
                                />
                                <GuestCopyLinkButton
                                    key={addedGuest.id}
                                    guest={addedGuest}
                                    variant="primary"
                                    size="sm"
                                    onCopied={(item) => announce(`Đã copy link mời cho ${item.name}.`)}
                                />
                            </AlertDialogFooter>
                        </>
                    )}
                </AlertDialogPopup>
            </AlertDialog>
        </div>
    );
}

export default AdminPage;
