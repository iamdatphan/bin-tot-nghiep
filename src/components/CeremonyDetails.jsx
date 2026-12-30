import { Fragment, useEffect, useRef, useState } from "react";
import { AutoHeight } from "@animate-ui/react/primitives/effects/auto-height";
import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { GradientText } from "@animate-ui/react/primitives/texts/gradient";
import { useNavigate } from "react-router";

import { graduationConfig } from "../config/graduation";
import { buildGoogleCalendarUrl, downloadIcsFile } from "../utils/calendar";
import { CalendarDays } from "./animate-ui/icons/CalendarDays";
import { Download } from "./animate-ui/icons/Download";
import { ExternalLink } from "./animate-ui/icons/ExternalLink";
import { MapPin } from "./animate-ui/icons/MapPin";
import { Button } from "./Button";
import { BotanicalSprig } from "./decorations/BotanicalSprig";
import { KeepsakeStamp } from "./decorations/KeepsakeStamp";
import { LaurelBranch } from "./decorations/LaurelMedallion";
import { OrnamentalDivider } from "./decorations/OrnamentalDivider";
import { StarburstConstellation } from "./decorations/StarburstConstellation";
import { WaxSealEmblem } from "./decorations/WaxSealEmblem";

const LOADING_ANNOUNCEMENT = "Đang tải thiệp mời...";

export function CeremonyDetails({ guest = null, isLoading = false } = {}) {
    const navigate = useNavigate();
    const displayName = guest?.name || graduationConfig.fallbackGuestName;
    const googleCalendarUrl = buildGoogleCalendarUrl(graduationConfig.calendarEvent);

    const [calendarOpen, setCalendarOpen] = useState(false);
    const [icsStatus, setIcsStatus] = useState("idle");
    const [loadingMessage, setLoadingMessage] = useState("");
    const icsTimerRef = useRef(null);
    const loadingTimerRef = useRef(null);
    const lastMessageRef = useRef("");
    const sealClicksRef = useRef(0);
    const sealResetTimerRef = useRef(null);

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
            if (sealResetTimerRef.current !== null) {
                window.clearTimeout(sealResetTimerRef.current);
            }
        };
    }, []);

    function handleSealClick() {
        if (sealResetTimerRef.current !== null) {
            window.clearTimeout(sealResetTimerRef.current);
        }
        sealClicksRef.current += 1;
        if (sealClicksRef.current >= 3) {
            sealClicksRef.current = 0;
            sealResetTimerRef.current = null;
            navigate("/admin");
            return;
        }
        sealResetTimerRef.current = window.setTimeout(() => {
            sealClicksRef.current = 0;
            sealResetTimerRef.current = null;
        }, 1200);
    }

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
            {/* Outer-edge desktop celestial constellations, well clear of the laurel branches */}
            <Effect
                inView
                inViewOnce
                fade
                delay={140}
                aria-hidden="true"
                className="pointer-events-none absolute top-36 left-3 z-0 hidden w-36 opacity-50 lg:block xl:top-44 xl:left-10 xl:w-52 2xl:left-16 2xl:w-60"
            >
                <StarburstConstellation className="w-full" />
            </Effect>
            <Effect
                inView
                inViewOnce
                fade
                delay={180}
                aria-hidden="true"
                className="pointer-events-none absolute top-10 right-3 z-0 hidden w-36 -scale-x-100 opacity-45 lg:block xl:top-12 xl:right-10 xl:w-52 2xl:right-16 2xl:w-60"
            >
                <StarburstConstellation className="w-full" />
            </Effect>

            <div className="relative mx-auto max-w-[68rem]">
                <p className="sr-only" role="status">
                    {loadingMessage}
                </p>

                {/* Open-paper invitation centerpiece bracketed by twin laurel branches */}
                <div className="relative mx-auto max-w-[54rem] py-4 text-center sm:py-6">
                    <div
                        className="pointer-events-none absolute top-1/2 left-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                        aria-hidden="true"
                    >
                        <span className="h-[min(92vw,34rem)] w-[min(92vw,34rem)] rounded-full bg-[radial-gradient(circle,rgba(255,253,249,0.92)_0%,rgba(250,247,242,0.42)_46%,transparent_72%)]" />
                    </div>

                    <Effect inView inViewOnce fade slide={{ direction: "up", offset: 18 }} className="relative z-10">
                        <div className="inline-flex max-w-full items-center justify-center gap-1.5 sm:gap-4 md:gap-6">
                            <LaurelBranch
                                side="left"
                                className="h-20 w-10 shrink-0 opacity-75 sm:h-32 sm:w-16 md:h-36 md:w-[4.5rem]"
                            />
                            <h2 id="invitation-heading" className="m-0 flex min-w-0 flex-col items-center">
                                <span className="font-display block text-[clamp(1.15rem,0.98rem+0.8vw,1.7rem)] leading-[1.3] font-normal tracking-[0.06em] text-gold-ink">
                                    {graduationConfig.invitationTitle}
                                </span>
                                <span
                                    aria-busy={isLoading ? "true" : undefined}
                                    inert={isLoading || undefined}
                                    aria-hidden={isLoading || undefined}
                                    className="guest-name-skeleton mt-2 block w-full sm:mt-3"
                                >
                                    <span className="guest-name-text font-display block text-[clamp(2.15rem,1.4rem+3.6vw,4.25rem)] leading-[1.16] tracking-[0.015em] text-ink [text-wrap:balance]">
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
                            <LaurelBranch
                                side="right"
                                className="h-20 w-10 shrink-0 opacity-75 sm:h-32 sm:w-16 md:h-36 md:w-[4.5rem]"
                            />
                        </div>

                        <p className="mt-4 mb-0 text-[0.95rem] leading-[1.7] text-ink-muted">
                            {graduationConfig.invitationConnector}{" "}
                            <span className="font-medium whitespace-nowrap text-ink">
                                {graduationConfig.graduateFullName}
                            </span>
                        </p>

                        <div
                            className="mx-auto mt-7 mb-0 w-full max-w-[22rem] opacity-85 sm:mt-8 sm:max-w-[28rem]"
                            aria-hidden="true"
                        >
                            <OrnamentalDivider variant="laurel" />
                        </div>
                    </Effect>
                </div>

                {/* 3-column ceremony details grid with BotanicalSprig separators and gold diamond labels */}
                <div className="relative z-10 mt-10 grid grid-cols-1 sm:mt-12 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch sm:gap-x-4 lg:gap-x-6">
                    {graduationConfig.ceremonyDetails.map((item, index) => (
                        <Fragment key={item.id}>
                            <Effect
                                inView
                                inViewOnce
                                fade
                                slide={{ direction: "up", offset: 16 }}
                                delay={index * 80}
                                className="relative py-2 sm:py-1"
                            >
                                {item.id === "address" && (
                                    <Effect
                                        inView
                                        inViewOnce
                                        fade
                                        zoom={{ initialScale: 0.94, scale: 1 }}
                                        delay={240}
                                        aria-hidden="true"
                                        className="pointer-events-none absolute -top-14 right-0 z-0 hidden w-24 rotate-[7deg] opacity-85 lg:block xl:-top-16 xl:-right-2 xl:w-32"
                                    >
                                        <KeepsakeStamp className="w-full" />
                                    </Effect>
                                )}
                                <p className="relative z-10 mb-2.5 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase">
                                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                    <span>{item.label}</span>
                                </p>
                                <p className="relative z-10 m-0 text-[clamp(1.08rem,1.02rem+0.3vw,1.18rem)] leading-[1.45] font-medium tracking-[-0.01em] text-ink tabular-nums [text-wrap:balance]">
                                    {item.value}
                                </p>
                                <p className="relative z-10 mt-2 mb-0 text-[0.9rem] leading-[1.6] text-ink-muted/90 tabular-nums [text-wrap:pretty]">
                                    {item.note}
                                </p>
                                {item.link && (
                                    <a
                                        href={item.link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-[0.82rem] tracking-[0.04em] text-ink underline decoration-gold underline-offset-4 transition-colors duration-[180ms] ease-out hover:text-ink-muted hover:decoration-ink focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                                    >
                                        <MapPin
                                            size={15}
                                            strokeWidth={1.75}
                                            animate
                                            loop
                                            loopDelay={0}
                                            delay={0}
                                            aria-hidden="true"
                                            className="shrink-0 overflow-visible"
                                        />
                                        <span>{item.link.label}</span>
                                    </a>
                                )}
                            </Effect>

                            {index < graduationConfig.ceremonyDetails.length - 1 && (
                                <Effect
                                    inView
                                    inViewOnce
                                    fade
                                    delay={index * 80 + 40}
                                    aria-hidden="true"
                                    className="my-3 flex h-14 items-center justify-center sm:my-0 sm:h-auto"
                                >
                                    <div
                                        className={`shrink-0 ${index === 0 ? "rotate-90 sm:rotate-0" : "-rotate-90 sm:rotate-180"}`}
                                    >
                                        <BotanicalSprig
                                            side={index === 0 ? "left" : "right"}
                                            className="h-32 w-14 opacity-80 sm:h-36 sm:w-16"
                                        />
                                    </div>
                                </Effect>
                            )}
                        </Fragment>
                    ))}
                </div>

                {/* Deep-ink add to calendar focal anchor */}
                <Effect inView inViewOnce fade delay={220} className="relative z-10 mt-12 flex flex-col items-center">
                    <Button
                        variant="primary"
                        size="md"
                        onClick={() => setCalendarOpen((open) => !open)}
                        aria-expanded={calendarOpen}
                        aria-controls="calendar-options"
                    >
                        <CalendarDays
                            size={15}
                            strokeWidth={1.75}
                            animate
                            loop
                            loopDelay={0}
                            delay={0}
                            aria-hidden="true"
                            className="shrink-0 overflow-visible"
                        />
                        <span>{graduationConfig.calendarEvent.buttonLabel}</span>
                    </Button>

                    <AutoHeight id="calendar-options" deps={[calendarOpen, icsStatus]} className="w-full">
                        {calendarOpen && (
                            <Effect
                                fade
                                slide={{ direction: "up", offset: 8 }}
                                className="flex flex-wrap items-center justify-center gap-2.5 px-2 pt-3 pb-2"
                            >
                                <Button asChild variant="secondary" size="sm">
                                    <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                                        <span>{graduationConfig.calendarEvent.googleLabel}</span>
                                        <ExternalLink
                                            size={14}
                                            strokeWidth={1.75}
                                            animate="default-loop"
                                            loop
                                            loopDelay={0}
                                            delay={0}
                                            aria-hidden="true"
                                            className="shrink-0 overflow-visible"
                                        />
                                    </a>
                                </Button>
                                <Button variant="secondary" size="sm" onClick={handleDownloadIcs}>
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
                                        <Download
                                            size={14}
                                            strokeWidth={1.75}
                                            animate="default-loop"
                                            loop
                                            loopDelay={0}
                                            delay={0}
                                            aria-hidden="true"
                                            className="shrink-0 overflow-visible"
                                        />
                                    )}
                                </Button>
                            </Effect>
                        )}
                    </AutoHeight>

                    <span className="sr-only" aria-live="polite">
                        {icsStatus === "downloaded" ? graduationConfig.calendarEvent.downloadedLabel : ""}
                    </span>
                </Effect>

                {/* Quiet calligraphic footer with diagonal wax seal anchor */}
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
                    <Effect
                        inView
                        inViewOnce
                        fade
                        zoom={{ initialScale: 0.9, scale: 1 }}
                        delay={160}
                        aria-hidden="true"
                        className="mx-auto mt-6 w-16 -rotate-6 opacity-90 sm:w-[4.5rem] md:absolute md:top-[56%] md:left-4 md:mx-0 md:mt-0 md:w-24 md:-translate-y-1/2 lg:left-14 lg:w-28"
                    >
                        <button
                            type="button"
                            tabIndex={-1}
                            onClick={handleSealClick}
                            className="block w-full cursor-crosshair default border-0 bg-transparent p-0 select-none focus:outline-none"
                        >
                            <WaxSealEmblem finish="gold" className="w-full" />
                        </button>
                    </Effect>
                </footer>
            </div>
        </section>
    );
}
