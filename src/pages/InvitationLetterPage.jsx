import { useEffect, useRef, useState } from "react";
import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { Link, useSearchParams } from "react-router";

import { graduationConfig } from "../config/graduation";
import { useGuestByCode } from "../hooks/useGuestByCode";
import { downloadIcsFile } from "../utils/calendar";

const LOADING_ANNOUNCEMENT = "Đang tải thiệp mời...";
const FALLBACK_GUEST = {
    id: null,
    code: null,
    name: graduationConfig.fallbackGuestName,
};

export function InvitationLetterPage({ guest: guestProp = null, isLoading: isLoadingProp = false } = {}) {
    const [searchParams] = useSearchParams();
    const isStandalone = guestProp === null && !isLoadingProp;
    const previewCode = isStandalone ? searchParams.get("k") || searchParams.get("guest") : null;
    const previewLookup = useGuestByCode(previewCode);

    const isLoading = isStandalone ? previewLookup.status === "loading" : isLoadingProp;
    const activeGuest = isStandalone ? (previewLookup.guest ?? FALLBACK_GUEST) : guestProp;

    const [icsStatus, setIcsStatus] = useState("idle");
    const [loadingMessage, setLoadingMessage] = useState("");
    const statusTimerRef = useRef(null);
    const loadingAnnouncementTimerRef = useRef(null);
    const lastLoadingMessageRef = useRef("");

    const mapsHref = graduationConfig.ceremonyDetails.find((item) => item.id === "address")?.link?.href;

    useEffect(() => {
        if (loadingAnnouncementTimerRef.current !== null) {
            window.clearTimeout(loadingAnnouncementTimerRef.current);
            loadingAnnouncementTimerRef.current = null;
        }

        if (isLoading) {
            loadingAnnouncementTimerRef.current = window.setTimeout(() => {
                const nextMessage =
                    lastLoadingMessageRef.current === LOADING_ANNOUNCEMENT
                        ? `${LOADING_ANNOUNCEMENT}\u00A0`
                        : LOADING_ANNOUNCEMENT;
                lastLoadingMessageRef.current = nextMessage;
                setLoadingMessage(nextMessage);
            }, 60);
        } else {
            setLoadingMessage("");
        }

        return () => {
            if (loadingAnnouncementTimerRef.current !== null) {
                window.clearTimeout(loadingAnnouncementTimerRef.current);
                loadingAnnouncementTimerRef.current = null;
            }
        };
    }, [isLoading]);

    useEffect(() => {
        const previousTitle = document.title;
        if (!isLoading && activeGuest?.name) {
            document.title = `Thiệp mời ${activeGuest.name} · Phạm Trọng Nguyên 2027`;
        } else {
            document.title = "Thiệp mời tốt nghiệp · Phạm Trọng Nguyên 2027";
        }
        return () => {
            document.title = previousTitle;
        };
    }, [isLoading, activeGuest?.name]);

    useEffect(() => {
        return () => {
            if (statusTimerRef.current !== null) {
                window.clearTimeout(statusTimerRef.current);
            }
        };
    }, []);

    function handleDownloadIcs() {
        downloadIcsFile(graduationConfig.calendarEvent);
        setIcsStatus("downloaded");
        if (statusTimerRef.current !== null) {
            window.clearTimeout(statusTimerRef.current);
        }
        statusTimerRef.current = window.setTimeout(() => {
            setIcsStatus("idle");
        }, 2600);
    }

    return (
        <div className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-paper font-sans text-ink">
            <header className="relative z-20 w-full px-4 pt-3.5 pb-1.5 sm:px-9 sm:pt-4">
                <div className="mx-auto flex max-w-[48rem] items-center justify-start">
                    <Link
                        to="/"
                        className="inline-flex min-h-11 shrink-0 items-center gap-[0.45rem] rounded-full border border-hairline bg-transparent px-4 py-[0.45rem] text-sm font-normal whitespace-nowrap text-ink no-underline transition-[background-color,border-color] duration-[180ms] ease-out hover:border-gold hover:bg-paper-soft focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                    >
                        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path
                                d="M13 8H3m0 0l4-4M3 8l4 4"
                                stroke="currentColor"
                                strokeWidth="1.35"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span>Trang chính</span>
                    </Link>
                </div>
            </header>

            <main className="flex flex-1 flex-col items-center justify-center px-[clamp(0.9rem,3.5vw,2rem)] pt-[clamp(0.75rem,2.5vh,1.5rem)] pb-[clamp(1.5rem,4vh,2.75rem)]">
                <p className="sr-only" role="status">
                    {loadingMessage}
                </p>

                <Effect fade slide={{ direction: "up", offset: 14 }} className="w-full max-w-[39rem]">
                    <article
                        aria-labelledby="card-guest-heading"
                        className="relative flex w-full flex-col items-center rounded border border-hairline bg-[#fffdf9]/78 px-4 pt-[1.55rem] pb-5 text-center shadow-[0_22px_54px_-32px_rgba(46,43,39,0.22)] before:pointer-events-none before:absolute before:inset-[9px] before:rounded-[2px] before:border before:border-gold/42 sm:px-11 sm:pt-[clamp(1.75rem,4vh,2.75rem)] sm:pb-[clamp(1.5rem,3.2vh,2.25rem)]"
                    >
                        <p className="m-0 mb-[0.55rem] text-base font-normal tracking-[0.01em] text-ink-muted sm:mb-[clamp(0.65rem,1.6vh,0.9rem)]">
                            {graduationConfig.invitationTitle}
                        </p>

                        <div
                            aria-busy={isLoading ? "true" : undefined}
                            inert={isLoading || undefined}
                            aria-hidden={isLoading || undefined}
                            className="guest-name-skeleton relative z-10 -mx-4 mb-4 w-[calc(100%+2rem)] border-y border-gold/65 bg-paper-soft px-4 py-3 sm:-mx-11 sm:mb-[clamp(1.05rem,2.4vh,1.5rem)] sm:w-[calc(100%+5.5rem)] sm:px-[clamp(1.25rem,4vw,2.5rem)] sm:py-[clamp(0.8rem,2.2vh,1.2rem)]"
                        >
                            <h1
                                id="card-guest-heading"
                                className="font-display m-0 text-[clamp(1.65rem,1.05rem+3vw,2.25rem)] leading-[1.14] font-normal tracking-[0.01em] text-ink [text-wrap:balance] sm:text-[clamp(1.85rem,1.2rem+2.5vw,3rem)]"
                            >
                                {isLoading ? "\u00A0" : activeGuest?.name || graduationConfig.fallbackGuestName}
                            </h1>
                        </div>

                        <p className="m-0 mb-[0.35rem] text-base text-ink-muted">đến dự lễ tốt nghiệp của</p>

                        <div className="mb-[1.1rem] inline-flex flex-col items-center sm:mb-[clamp(1.25rem,2.7vh,1.75rem)]">
                            <h2 className="font-display m-0 text-[clamp(1.5rem,1.15rem+1.3vw,2.15rem)] leading-[1.2] font-normal tracking-[0.04em] text-ink [text-wrap:balance]">
                                {graduationConfig.graduateFullName}
                            </h2>
                            <div
                                className="mt-2 flex w-[min(100%,13rem)] items-center justify-center gap-[0.55rem]"
                                aria-hidden="true"
                            >
                                <span className="h-px flex-1 bg-gold" />
                                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                                <span className="h-px flex-1 bg-gold" />
                            </div>
                        </div>

                        <div className="mb-[clamp(0.75rem,1.8vh,1.05rem)] flex w-[min(100%,22rem)] items-center justify-center gap-[0.85rem]">
                            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
                            <p className="m-0 text-sm font-medium whitespace-nowrap text-gold-ink">Thông tin buổi lễ</p>
                            <span className="h-px flex-1 bg-hairline" aria-hidden="true" />
                        </div>

                        <p className="m-0 mb-[0.9rem] inline-flex flex-wrap items-center justify-center gap-x-[0.65rem] gap-y-[0.35rem] rounded-full border border-gold bg-paper-soft px-5 py-[0.52rem] text-base leading-[1.3] font-medium tracking-[0.04em] text-ink tabular-nums sm:mb-[clamp(1rem,2.4vh,1.4rem)] sm:px-6 sm:py-[0.58rem]">
                            <span>09.01.2027</span>
                            <span className="text-gold-ink" aria-hidden="true">
                                ·
                            </span>
                            <span>16:00 - 17:00</span>
                        </p>

                        <div className="flex max-w-[32rem] flex-col items-center gap-[0.22rem]">
                            <p className="m-0 text-base leading-[1.45] font-medium text-ink [text-wrap:balance]">
                                <span className="block sm:inline">{graduationConfig.universityLine1}</span>{" "}
                                <span className="block sm:inline">{graduationConfig.universityLine2}</span>
                            </p>
                            <p className="m-0 text-base leading-[1.4] font-medium text-gold-ink">Hội trường A</p>
                            <p className="m-0 mt-[0.1rem] text-sm leading-[1.5] text-ink-muted [text-wrap:balance]">
                                01 Võ Văn Ngân, P. Thủ Đức, TP. Hồ Chí Minh
                            </p>
                        </div>

                        <div
                            className="mx-auto mt-[0.95rem] mb-2 h-px w-[min(100%,14rem)] bg-hairline sm:mt-[clamp(1.05rem,2.4vh,1.45rem)] sm:mb-[clamp(0.65rem,1.6vh,0.9rem)]"
                            aria-hidden="true"
                        />

                        <div className="flex flex-nowrap items-center justify-center gap-x-[0.95rem] gap-y-[0.35rem] sm:flex-wrap sm:gap-x-[1.4rem]">
                            {mapsHref && (
                                <a
                                    href={mapsHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center gap-[0.3rem] px-[0.15rem] py-[0.35rem] text-sm font-normal whitespace-nowrap text-ink underline decoration-gold underline-offset-4 transition-colors duration-[180ms] ease-out hover:text-ink-muted hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                                >
                                    <span>Xem trên Google Maps</span>
                                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                        <path
                                            d="M6 3.5h6.5V10M12.5 3.5l-8 8"
                                            stroke="currentColor"
                                            strokeWidth="1.35"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                            )}

                            <button
                                type="button"
                                onClick={handleDownloadIcs}
                                className="inline-flex min-h-11 cursor-pointer items-center gap-[0.3rem] border-0 bg-transparent px-[0.15rem] py-[0.35rem] text-sm font-normal whitespace-nowrap text-ink underline decoration-gold underline-offset-4 transition-colors duration-[180ms] ease-out hover:text-ink-muted hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                            >
                                <span>
                                    {icsStatus === "downloaded"
                                        ? graduationConfig.calendarEvent.downloadedLabel
                                        : "Thêm vào lịch (.ics)"}
                                </span>
                            </button>
                        </div>

                        <span className="sr-only" aria-live="polite">
                            {icsStatus === "downloaded" ? graduationConfig.calendarEvent.downloadedLabel : ""}
                        </span>
                    </article>
                </Effect>
            </main>
        </div>
    );
}
