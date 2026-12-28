import { useState } from "react";
import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { AutoHeight } from "@animate-ui/react/primitives/effects/auto-height";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";

import { graduationConfig } from "../config/graduation";
import { buildGoogleCalendarUrl, downloadIcsFile } from "../utils/calendar";

export function CeremonyDetails() {
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [icsStatus, setIcsStatus] = useState("idle");

    const googleCalendarUrl = buildGoogleCalendarUrl(graduationConfig.calendarEvent);

    function handleDownloadIcs() {
        downloadIcsFile(graduationConfig.calendarEvent);
        setIcsStatus("downloaded");
        window.setTimeout(() => setIcsStatus("idle"), 2600);
    }

    return (
        <section
            id="thong-tin"
            aria-labelledby="invitation-heading"
            className="border-t border-[var(--border-hairline)] bg-[rgba(243,238,228,0.45)] px-8 py-20 sm:px-12 sm:py-24 lg:px-16"
        >
            <div className="mx-auto max-w-[68rem]">
                {/* Invitation message */}
                <Effect
                    inView
                    inViewOnce
                    fade
                    slide={{ direction: "up", offset: 18 }}
                    className="mx-auto max-w-[40rem] text-center"
                >
                    <h2
                        id="invitation-heading"
                        className="font-display m-0 text-[clamp(1.75rem,1.25rem+1.8vw,2.6rem)] font-normal tracking-[0.06em] text-[var(--ink-primary)]"
                    >
                        <SplittingText
                            text={graduationConfig.invitationTitle}
                            type="words"
                            inView
                            inViewOnce
                            initial={{ y: 16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            stagger={0.09}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </h2>
                    <p className="mx-auto mt-5 mb-0 max-w-[56ch] text-left text-[0.98rem] leading-[1.75] text-[var(--ink-muted)] [text-wrap:pretty]">
                        {graduationConfig.invitationBody}
                    </p>
                </Effect>

                {/* 3-column ceremony details grid */}
                <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
                    {graduationConfig.ceremonyDetails.map((item, index) => (
                        <Effect
                            key={item.id}
                            inView
                            inViewOnce
                            fade
                            slide={{ direction: "up", offset: 16 }}
                            delay={index * 80}
                            className="detail-card"
                        >
                            <p className="mb-2 text-[0.72rem] font-medium tracking-[0.2em] text-[var(--ink-muted)] uppercase">
                                {item.label}
                            </p>
                            <p className="m-0 text-[1.05rem] font-medium leading-[1.45] text-[var(--ink-primary)] [text-wrap:balance]">
                                {item.value}
                            </p>
                            <p className="mt-2 mb-0 text-[0.88rem] leading-[1.6] text-[var(--ink-muted)] [text-wrap:pretty]">
                                {item.note}
                            </p>
                            {item.link && (
                                <a
                                    href={item.link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] tracking-[0.04em] text-[var(--ink-primary)] underline decoration-[var(--accent-gold)] underline-offset-4 transition-colors hover:text-[var(--ink-muted)] hover:decoration-[var(--ink-primary)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--ink-primary)]"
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

                {/* Add to calendar action */}
                <Effect inView inViewOnce fade delay={220} className="mt-12 flex flex-col items-center">
                    <button
                        type="button"
                        onClick={() => setCalendarOpen((open) => !open)}
                        aria-expanded={calendarOpen}
                        aria-controls="calendar-options"
                        className="action-button"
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
                                    className="action-sub-button"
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
                                <button type="button" onClick={handleDownloadIcs} className="action-sub-button">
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
                <footer className="mt-20 border-t border-[var(--border-hairline)] pt-12 text-center">
                    <Effect inView inViewOnce fade blur={{ initialBlur: 4, blur: 0 }}>
                        <p className="footer-script m-0">{graduationConfig.footerScript}</p>
                        <p className="footer-script-sub -mt-1 mb-0">{graduationConfig.footerScriptSub}</p>
                        <p className="mt-4 mb-0 text-[0.82rem] tracking-[0.14em] text-[var(--ink-muted)] uppercase">
                            {graduationConfig.footerNote}
                        </p>
                    </Effect>
                </footer>
            </div>
        </section>
    );
}
