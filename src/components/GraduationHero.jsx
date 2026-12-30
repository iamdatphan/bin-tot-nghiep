import { Effect } from "@animate-ui/react/primitives/effects/effect";
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt";
import { SplittingText } from "@animate-ui/react/primitives/texts/splitting";
import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { ArrowDown } from "./animate-ui/icons/ArrowDown";

import portraitImg from "../assets/bin.jpg";
import { graduationConfig } from "../config/graduation";
import { CornerFrame } from "./decorations/CornerFiligree";
import { ScallopRing } from "./ScallopRing";

function reverseWordDelay(text, startMs, stepSec) {
    const words = text.trim().match(/\S+/g)?.length ?? 0;
    return startMs + Math.max(0, words - 1) * Math.abs(stepSec) * 1000;
}

export function GraduationHero() {
    return (
        <section
            aria-label="Thông báo tốt nghiệp"
            className="relative flex min-h-[100svh] flex-col justify-between px-7 pt-9 pb-8 sm:px-12 sm:pt-11 sm:pb-9 lg:px-16 lg:pt-11 lg:pb-9"
        >
            <Effect
                aria-hidden="true"
                fade
                delay={520}
                className="pointer-events-none absolute inset-0 z-0"
            >
                <CornerFrame
                    inset="inset-3 sm:inset-5 lg:inset-7"
                    ornamentClassName="h-11 w-11 sm:h-16 sm:w-16 lg:h-20 lg:w-20"
                    className="opacity-70"
                />
            </Effect>

            <div className="relative z-10 mx-auto flex w-full max-w-[78rem] flex-1 flex-col justify-between gap-2 sm:gap-3">
                {/* Centerpiece: calligraphic heading anchored closely above interlocking 2 [portrait] 2 7 */}
                <div className="hero-stage-wrap my-auto py-2 sm:py-0">
                    <header className="mb-2 flex items-start justify-start sm:-mb-8 sm:pl-[4%] lg:-mb-12">
                        <Effect
                            fade
                            blur={{ initialBlur: 6, blur: 0 }}
                            slide={{ direction: "down", offset: 18 }}
                            delay={720}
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
                            slide={{ direction: "down", offset: 34 }}
                            zoom={{ initialScale: 0.92, scale: 1 }}
                            delay={290}
                        >
                            2
                        </Effect>

                        {/* Layer 1: Wavy scalloped SVG ring framing the portrait */}
                        <Effect
                            className="hero-scallop"
                            aria-hidden="true"
                            fade
                            zoom={{ initialScale: 0.84, scale: 1 }}
                            delay={220}
                        >
                            <ScallopRing className="h-full w-full" />
                        </Effect>

                        {/* Layer 2: Circular portrait of Phạm Trọng Nguyên */}
                        <Effect
                            className="hero-portrait-frame"
                            fade
                            blur={{ initialBlur: 10, blur: 0 }}
                            zoom={{ initialScale: 0.88, scale: 1 }}
                            delay={170}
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
                            blur={{ initialBlur: 5, blur: 0 }}
                            slide={{ direction: "right", offset: 36 }}
                            delay={60}
                        >
                            2
                        </Effect>

                        {/* Layer 3: Lower-right "7" nestled beneath the middle "2" */}
                        <Effect
                            className="hero-numeral hero-numeral-right"
                            aria-hidden="true"
                            fade
                            blur={{ initialBlur: 5, blur: 0 }}
                            slide={{ direction: "left", offset: 36 }}
                            delay={410}
                        >
                            7
                        </Effect>
                    </div>
                </div>

                {/* Bottom row: bottom-right on mobile (diagonal scan), bottom-left/right on desktop */}
                <div className="flex flex-col items-end gap-3 pt-1 text-right sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:text-left">
                    <h1 className="hero-name m-0">
                        <SplittingText
                            text={graduationConfig.graduateFullName}
                            type="words"
                            delay={860}
                            stagger={0.1}
                            initial={{ x: -24, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </h1>

                    <div className="sm:max-w-[30rem] sm:text-right">
                        <p className="font-display m-0 text-[clamp(0.92rem,0.7rem+0.75vw,1.32rem)] leading-[1.35] font-normal tracking-[0.09em] text-ink uppercase">
                            <span className="block">
                                <SplittingText
                                    text={graduationConfig.universityLine1}
                                    type="words"
                                    delay={reverseWordDelay(graduationConfig.universityLine1, 960, 0.08)}
                                    stagger={-0.08}
                                    initial={{ x: 24, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </span>{" "}
                            <span className="block">
                                <SplittingText
                                    text={graduationConfig.universityLine2}
                                    type="words"
                                    delay={reverseWordDelay(graduationConfig.universityLine2, 1080, 0.08)}
                                    stagger={-0.08}
                                    initial={{ x: 24, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </span>
                        </p>
                    </div>
                </div>

                {/* Quiet scroll cue */}
                <div className="flex justify-center pt-1">
                    <Effect fade delay={1420}>
                        <a
                            href="#thong-tin"
                            className="group inline-flex items-center gap-2 text-[0.9rem] tracking-[0.16em] text-ink-muted  transition-colors duration-[180ms] ease-out hover:text-ink focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                        >
                            <ShimmeringText
                                text={graduationConfig.scrollCueLabel}
                                color="var(--color-ink-muted)"
                                shimmeringColor="#B59B72"
                                duration={2.4}
                                wave={false}
                            />
                            <ArrowDown
                                size={17}
                                animate="default-loop"
                                loop
                                aria-hidden="true"
                                className="shrink-0"
                            />
                        </a>
                    </Effect>
                </div>
            </div>
        </section>
    );
}
