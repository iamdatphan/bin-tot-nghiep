import { useEffect, useRef, useState } from "react";
import { AutoHeight } from "@animate-ui/react/primitives/effects/auto-height";
import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { GradientText } from "@animate-ui/react/primitives/texts/gradient";

import { graduationConfig } from "../config/graduation";
import { buildGoogleCalendarUrl, downloadIcsFile } from "../utils/calendar";
import { ScallopRing } from "./ScallopRing";

const LOADING_ANNOUNCEMENT = "Đang tải thiệp mời...";

export function CeremonyDetails({ guest = null, isLoading = false } = {}) {
    const displayName = guest?.name || graduationConfig.fallbackGuestName;
    const googleCalendarUrl = buildGoogleCalendarUrl(graduationConfig.calendarEvent);

    const [calendarOpen, setCalendarOpen] = useState(false);
    const [icsStatus, setIcsStatus] = useState("idle");
    const [loadingMessage, setLoadingMessage] = useState("");
    const icsTimerRef = useRef(null);
    const loadingTimerRef = useRef(null);
    const lastMessageRef = useRef("");

    useEffect(() => {
        if (loadingTimerRef.current !== null) {
            window.clearTimeout(loadingTimerRef.current);
            loadingTimerRef.current = null;
        }

        if (isLoading) {
            loadingTimerRef.current = window.setTimeout(() => {
                const nextMessage =
                    lastMessageRef.current === LOADING_ANNOUNCEMENT
                        ? `${LOADING_ANNOUNCEMENT}\u00A0`
                        : LOADING_ANNOUNCEMENT;
                lastMessageRef.current = nextMessage;
                setLoadingMessage(nextMessage);
            }, 60);
        } else {
            setLoadingMessage("");
        }

        return () => {
            if (loadingTimerRef.current !== null) {
                window.clearTimeout(loadingTimerRef.current);
                loadingTimerRef.current = null;
            }
        };
    }, [isLoading]);

    useEffect(() => {
        return () => {
            if (icsTimerRef.current !== null) {
                window.clearTimeout(icsTimerRef.current);
            }
        };
    }, []);

    function handleDownloadIcs() {
        downloadIcsFile(graduationConfig.calendarEvent);
        setIcsStatus("downloaded");
        if (icsTimerRef.current !== null) {
            window.clearTimeout(icsTimerRef.current);
        }
        icsTimerRef.current = window.setTimeout(() => {
            setIcsStatus("idle");
        }, 2600);
    }

    return (
        <section
            id="thong-tin"
            aria-labelledby="invitation-heading"
            className="relative overflow-x-clip border-t border-hairline bg-paper-soft/45 px-8 py-20 sm:px-12 sm:py-24 lg:px-16"
        >
            <div className="mx-auto max-w-[68rem]">
                <p className="sr-only" role="status">
                    {loadingMessage}
                </p>

                {/* Open-paper invitation centerpiece with subtle scalloped watermark */}
                <div className="relative mx-auto max-w-[44rem] py-4 text-center sm:py-6">
                    <div
                        className="pointer-events-none absolute top-1/2 left-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                        aria-hidden="true"
                    >
                        <span className="h-[min(92vw,34rem)] w-[min(92vw,34rem)] rounded-full bg-[radial-gradient(circle,rgba(255,253,249,0.92)_0%,rgba(250,247,242,0.42)_46%,transparent_72%)]" />
                        <ScallopRing className="absolute h-[min(76vw,23.5rem)] w-[min(76vw,23.5rem)] opacity-[0.26]" />
                    </div>

                    <Effect
                        inView
                        inViewOnce
                        fade
                        slide={{ direction: "up", offset: 18 }}
                        className="relative z-10"
                    >
                        <h2 id="invitation-heading" className="m-0 flex flex-col items-center">
                            <span className="font-display block text-[clamp(1.25rem,1.05rem+0.8vw,1.7rem)] leading-[1.3] font-normal tracking-[0.06em] text-gold-ink">
                                {graduationConfig.invitationTitle}
                            </span>
                            <span
                                aria-busy={isLoading ? "true" : undefined}
                                inert={isLoading || undefined}
                                aria-hidden={isLoading || undefined}
                                className="guest-name-skeleton mt-2.5 block w-full sm:mt-3"
                            >
                                <span className="guest-name-text font-display block text-[clamp(2.65rem,1.7rem+3.8vw,4.35rem)] leading-[1.16] tracking-[0.015em] text-ink [text-wrap:balance]">
                                    {isLoading ? (
                                        "\u00A0"
                                    ) : (
                                        <GradientText
                                            text={displayName}
                                            gradient="linear-gradient(90deg, #2E2B27 0%, #2E2B27 32%, #A88B5D 48%, #C4A97A 52%, #2E2B27 68%, #2E2B27 100%)"
                                            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                                            style={{ paddingBlock: "0.08em" }}
                                        />
                                    )}
                                </span>
                            </span>
                        </h2>

                        <div
                            className="mx-auto mt-5 mb-4 flex w-36 items-center justify-center gap-3"
                            aria-hidden="true"
                        >
                            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/80" />
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/80" />
                        </div>

                        <p className="m-0 text-[0.95rem] leading-[1.7] text-ink-muted">
                            {graduationConfig.invitationConnector}{" "}
                            <span className="font-medium whitespace-nowrap text-ink">
                                {graduationConfig.graduateFullName}
                            </span>
                        </p>
                    </Effect>
                </div>

                {/* 3-column ceremony details grid with vertical dividers and gold diamond labels */}
                <div className="relative z-10 mt-16 grid grid-cols-1 divide-y divide-hairline sm:mt-20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    {graduationConfig.ceremonyDetails.map((item, index) => (
                        <Effect
                            key={item.id}
                            inView
                            inViewOnce
                            fade
                            slide={{ direction: "up", offset: 16 }}
                            delay={index * 80}
                            className="py-6 first:pt-0 last:pb-0 sm:px-8 sm:py-1 first:sm:pl-0 last:sm:pr-0"
                        >
                            <p className="mb-2.5 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase">
                                <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                <span>{item.label}</span>
                            </p>
                            <p className="m-0 text-[clamp(1.08rem,1.02rem+0.3vw,1.18rem)] leading-[1.45] font-medium tracking-[-0.01em] text-ink tabular-nums [text-wrap:balance]">
                                {item.value}
                            </p>
                            <p className="mt-2 mb-0 text-[0.9rem] leading-[1.6] text-ink-muted/90 tabular-nums [text-wrap:pretty]">
                                {item.note}
                            </p>
                            {item.link && (
                                <a
                                    href={item.link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] tracking-[0.04em] text-ink underline decoration-gold underline-offset-4 transition-colors duration-[180ms] ease-out hover:text-ink-muted hover:decoration-ink focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                                >
                                    <svg
                                        className="h-3.5 w-3.5 shrink-0"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path
                                            d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 10-9 0C3.5 9.9 8 14 8 14z"
                                            stroke="currentColor"
                                            strokeWidth="1.25"
                                            strokeLinejoin="round"
                                        />
                                        <circle cx="8" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.25" />
                                    </svg>
                                    <span>{item.link.label}</span>
                                </a>
                            )}
                        </Effect>
                    ))}
                </div>

                {/* Deep-ink add to calendar focal anchor */}
                <Effect inView inViewOnce fade delay={220} className="relative z-10 mt-12 flex flex-col items-center">
                    <button
                        type="button"
                        onClick={() => setCalendarOpen((open) => !open)}
                        aria-expanded={calendarOpen}
                        aria-controls="calendar-options"
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink bg-ink px-5 py-2.5 text-[0.84rem] tracking-[0.05em] text-paper shadow-[0_12px_28px_-16px_rgba(46,43,39,0.55)] transition-[background-color,border-color,transform,box-shadow] duration-[180ms] ease-out hover:border-[#3d3933] hover:bg-[#3d3933] hover:shadow-[0_14px_30px_-16px_rgba(46,43,39,0.65)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink motion-safe:hover:-translate-y-[1px] aria-expanded:border-[#3d3933] aria-expanded:bg-[#3d3933]"
                    >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <rect
                                x="2"
                                y="3"
                                width="12"
                                height="11"
                                rx="1.5"
                                stroke="currentColor"
                                strokeWidth="1.25"
                            />
                            <path
                                d="M5 1.5v3M11 1.5v3M2 6.5h12"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                            />
                        </svg>
                        <span>{graduationConfig.calendarEvent.buttonLabel}</span>
                    </button>

                    <AutoHeight id="calendar-options" deps={[calendarOpen, icsStatus]} className="w-full">
                        {calendarOpen && (
                            <Effect
                                fade
                                slide={{ direction: "up", offset: 8 }}
                                className="flex flex-wrap items-center justify-center gap-2.5 px-2 pt-3 pb-2"
                            >
                                <a
                                    href={googleCalendarUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-[#fffdf9]/85 px-4 py-1.5 text-[0.82rem] tracking-[0.04em] text-ink no-underline transition-[background-color,border-color,color] duration-[180ms] ease-out hover:border-gold hover:bg-paper-soft focus-visible:border-gold focus-visible:bg-paper-soft focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                                >
                                    <span>{graduationConfig.calendarEvent.googleLabel}</span>
                                    <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                        <path
                                            d="M6 3.5h6.5V10M12.5 3.5l-8 8"
                                            stroke="currentColor"
                                            strokeWidth="1.25"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </a>
                                <button
                                    type="button"
                                    onClick={handleDownloadIcs}
                                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-[#fffdf9]/85 px-4 py-1.5 text-[0.82rem] tracking-[0.04em] text-ink no-underline transition-[background-color,border-color,color] duration-[180ms] ease-out hover:border-gold hover:bg-paper-soft focus-visible:border-gold focus-visible:bg-paper-soft focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                                >
                                    <span>
                                        {icsStatus === "downloaded"
                                            ? graduationConfig.calendarEvent.downloadedLabel
                                            : graduationConfig.calendarEvent.icsLabel}
                                    </span>
                                    {icsStatus === "downloaded" ? (
                                        <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                            <path
                                                d="M3.2 8.5l3 3 6.6-6.8"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    ) : (
                                        <svg className="h-3 w-3" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                            <path
                                                d="M8 2.5v8m0 0l-3-3m3 3l3-3M3 13h10"
                                                stroke="currentColor"
                                                strokeWidth="1.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </Effect>
                        )}
                    </AutoHeight>

                    <span className="sr-only" aria-live="polite">
                        {icsStatus === "downloaded" ? graduationConfig.calendarEvent.downloadedLabel : ""}
                    </span>
                </Effect>

                {/* Quiet calligraphic footer */}
                <footer className="relative z-10 mt-20 border-t border-hairline pt-12 text-center">
                    <Effect inView inViewOnce fade blur={{ initialBlur: 4, blur: 0 }}>
                        <p className="font-script m-0 text-[clamp(2.5rem,1.8rem+2.4vw,3.8rem)] leading-[1.45] font-normal text-ink">
                            {graduationConfig.footerScript}
                        </p>
                        <p className="font-script -mt-1 mb-0 text-[clamp(2.1rem,1.55rem+1.9vw,3.1rem)] leading-[1.45] font-normal text-ink">
                            {graduationConfig.footerScriptSub}
                        </p>
                        <p className="mt-4 mb-0 text-[0.82rem] tracking-[0.14em] text-ink-muted uppercase">
                            {graduationConfig.footerNote}
                        </p>
                    </Effect>
                </footer>
            </div>
        </section>
    );
}
