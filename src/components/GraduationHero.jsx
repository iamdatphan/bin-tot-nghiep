import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { GradientText } from "@animate-ui/react/primitives/texts/gradient";
import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";

import portraitImg from "../assets/bin.jpg";
import { graduationConfig } from "../config/graduation";
import { ScallopRing } from "./ScallopRing";

export function GraduationHero() {
    return (
        <section
            aria-label="Thông báo tốt nghiệp"
            className="relative flex min-h-[100svh] flex-col justify-between px-7 pt-9 pb-8 sm:px-12 sm:pt-11 sm:pb-9 lg:px-16 lg:pt-11 lg:pb-9"
        >
            <div className="mx-auto flex w-full max-w-[78rem] flex-1 flex-col justify-between gap-2 sm:gap-3">
                {/* Centerpiece: calligraphic heading anchored closely above interlocking 2 [portrait] 2 7 */}
                <div className="hero-stage-wrap my-auto py-2 sm:py-0">
                    <header className="mb-2 flex items-start justify-start sm:-mb-8 sm:pl-[4%] lg:-mb-12">
                        <Effect
                            fade
                            blur={{ initialBlur: 6, blur: 0 }}
                            slide={{ direction: "up", offset: 18 }}
                            delay={80}
                        >
                            <p className="font-script m-0 inline-block origin-[left_center] -rotate-11 pt-[0.42em] pr-[0.25em] pb-[0.1em] text-[clamp(2.2rem,1.2rem+2.8vw,4rem)] leading-[1.45] font-normal text-ink">
                                {graduationConfig.scriptHeading}
                            </p>
                        </Effect>
                    </header>

                    <div className="hero-stage">
                        <span className="sr-only">{graduationConfig.year}</span>

                        {/* Layer 1: Raised middle "2" behind the right edge of the portrait */}
                        <Effect
                            className="hero-numeral hero-numeral-mid"
                            aria-hidden="true"
                            fade
                            slide={{ direction: "up", offset: 26 }}
                            delay={280}
                        >
                            2
                        </Effect>

                        {/* Layer 1: Wavy scalloped SVG ring framing the portrait */}
                        <Effect
                            className="hero-scallop"
                            aria-hidden="true"
                            fade
                            zoom={{ initialScale: 0.94, scale: 1 }}
                            delay={200}
                        >
                            <ScallopRing className="h-full w-full" />
                        </Effect>

                        {/* Layer 2: Circular portrait of Phạm Trọng Nguyên */}
                        <Effect
                            className="hero-portrait-frame"
                            fade
                            blur={{ initialBlur: 8, blur: 0 }}
                            zoom={{ initialScale: 0.94, scale: 1 }}
                            delay={140}
                        >
                            <Tilt maxTilt={5} perspective={900} className="h-full w-full">
                                <TiltContent className="h-full w-full overflow-hidden rounded-full">
                                    <img
                                        src={portraitImg}
                                        alt={`Chân dung ${graduationConfig.graduateFullName}`}
                                        width={2048}
                                        height={2048}
                                        fetchPriority="high"
                                        className="hero-portrait-img"
                                    />
                                </TiltContent>
                            </Tilt>
                        </Effect>

                        {/* Layer 3: Left "2" overlapping the left side of the portrait */}
                        <Effect
                            className="hero-numeral hero-numeral-left"
                            aria-hidden="true"
                            fade
                            slide={{ direction: "up", offset: 26 }}
                            delay={220}
                        >
                            2
                        </Effect>

                        {/* Layer 3: Lower-right "7" nestled beneath the middle "2" */}
                        <Effect
                            className="hero-numeral hero-numeral-right"
                            aria-hidden="true"
                            fade
                            slide={{ direction: "up", offset: 26 }}
                            delay={350}
                        >
                            7
                        </Effect>
                    </div>
                </div>

                {/* Bottom row: bottom-right on mobile (diagonal scan), bottom-left/right on desktop */}
                <div className="flex flex-col items-end gap-3 pt-1 text-right sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:text-left">
                    <Effect fade slide={{ direction: "up", offset: 14 }} delay={420}>
                        <h1 className="hero-name m-0">
                            <GradientText
                                text={graduationConfig.graduateFullName}
                                gradient="linear-gradient(90deg, #2E2B27 0%, #2E2B27 32%, #A88B5D 48%, #C4A97A 52%, #2E2B27 68%, #2E2B27 100%)"
                                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                                style={{ paddingBlock: "0.12em" }}
                            />
                        </h1>
                    </Effect>

                    <Effect
                        fade
                        slide={{ direction: "up", offset: 14 }}
                        delay={480}
                        className="sm:max-w-[30rem] sm:text-right"
                    >
                        <p className="font-display m-0 text-[clamp(0.92rem,0.7rem+0.75vw,1.32rem)] leading-[1.35] font-normal tracking-[0.09em] text-ink uppercase">
                            <span className="block">{graduationConfig.universityLine1}</span>{" "}
                            <span className="block">{graduationConfig.universityLine2}</span>
                        </p>
                    </Effect>
                </div>

                {/* Quiet scroll cue */}
                <div className="flex justify-center pt-1">
                    <Effect fade delay={620}>
                        <a
                            href="#thong-tin"
                            className="group inline-flex items-center gap-2 text-[0.78rem] tracking-[0.16em] text-ink-muted uppercase transition-colors duration-[180ms] ease-out hover:text-ink focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                        >
                            <ShimmeringText
                                text={graduationConfig.scrollCueLabel}
                                color="var(--color-ink-muted)"
                                shimmeringColor="#B59B72"
                                duration={2.4}
                                wave={false}
                            />
                            <svg
                                className="h-3.5 w-3.5 transition-transform duration-[220ms] ease-out motion-safe:group-hover:translate-y-[3px]"
                                viewBox="0 0 16 16"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path
                                    d="M8 3v10m0 0l-4-4m4 4l4-4"
                                    stroke="currentColor"
                                    strokeWidth="1.25"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </a>
                    </Effect>
                </div>
            </div>
        </section>
    );
}
