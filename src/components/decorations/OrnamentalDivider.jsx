import { useId } from "react";

function buildScallopCrestPath() {
    const startX = 216;
    const endX = 424;
    const cy = 22;
    const lobes = 7;
    const samples = 120;
    const points = [];

    for (let i = 0; i <= samples; i += 1) {
        const t = i / samples;
        const x = startX + (endX - startX) * t;
        // Taper envelope so wave meets the straight hairlines seamlessly at both ends
        const envelope = Math.sin(t * Math.PI);
        const y = cy + Math.sin(t * Math.PI * 2 * lobes) * 7.5 * envelope;
        points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    return points.join(" ");
}

const SCALLOP_CREST_PATH = buildScallopCrestPath();

function DiamondCenter() {
    return (
        <>
            {/* Graduating side dots */}
            <circle cx="283" cy="22" r="1.4" fill="var(--deco-gold, #c7b89e)" />
            <circle cx="292" cy="22" r="2.1" fill="var(--deco-gold-strong, #8e7855)" />
            <circle cx="348" cy="22" r="2.1" fill="var(--deco-gold-strong, #8e7855)" />
            <circle cx="357" cy="22" r="1.4" fill="var(--deco-gold, #c7b89e)" />

            {/* Interlocking double diamonds */}
            <rect
                x="306"
                y="14"
                width="16"
                height="16"
                transform="rotate(45 314 22)"
                fill="none"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.1"
            />
            <rect
                x="318"
                y="14"
                width="16"
                height="16"
                transform="rotate(45 326 22)"
                fill="none"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.1"
            />
            <rect
                x="316"
                y="18"
                width="8"
                height="8"
                transform="rotate(45 320 22)"
                fill="var(--deco-gold, #c7b89e)"
                fillOpacity="0.4"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.9"
            />
        </>
    );
}

export function OrnamentalDivider({
    variant = "laurel",
    fullWidth = false,
    ornamentClassName = "h-7 w-auto",
    className = "",
}) {
    const uid = useId().replace(/:/g, "");
    const leftGradId = `${uid}-left`;
    const rightGradId = `${uid}-right`;
    const lineEndLeft = variant === "diamond" ? 274 : variant === "scallop" ? 200 : 262;
    const lineStartRight = variant === "diamond" ? 366 : variant === "scallop" ? 440 : 378;

    if (fullWidth && variant === "diamond") {
        return (
            <div aria-hidden="true" className={`flex w-full items-center ${className}`.trim()}>
                <span className="h-px flex-1 bg-gradient-to-r from-hairline/55 via-hairline to-gold/85" />
                <svg
                    viewBox="276 4 88 36"
                    fill="none"
                    aria-hidden="true"
                    focusable="false"
                    className={`shrink-0 ${ornamentClassName}`.trim()}
                >
                    <DiamondCenter />
                </svg>
                <span className="h-px flex-1 bg-gradient-to-l from-hairline/55 via-hairline to-gold/85" />
            </div>
        );
    }

    return (
        <svg
            viewBox="0 0 640 44"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`w-full max-w-full h-auto ${className}`.trim()}
        >
            <defs>
                <linearGradient
                    id={leftGradId}
                    gradientUnits="userSpaceOnUse"
                    x1="16"
                    y1="22"
                    x2={lineEndLeft}
                    y2="22"
                >
                    <stop offset="0%" stopColor="var(--deco-gold, #c7b89e)" stopOpacity="0" />
                    <stop offset="55%" stopColor="var(--deco-gold, #c7b89e)" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="var(--deco-gold-strong, #8e7855)" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient
                    id={rightGradId}
                    gradientUnits="userSpaceOnUse"
                    x1={lineStartRight}
                    y1="22"
                    x2="624"
                    y2="22"
                >
                    <stop offset="0%" stopColor="var(--deco-gold-strong, #8e7855)" stopOpacity="0.95" />
                    <stop offset="45%" stopColor="var(--deco-gold, #c7b89e)" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="var(--deco-gold, #c7b89e)" stopOpacity="0" />
                </linearGradient>
            </defs>

            {variant === "laurel" && (
                <g>
                    <line x1="16" y1="22" x2="262" y2="22" stroke={`url(#${leftGradId})`} strokeWidth="1" />
                    <line x1="378" y1="22" x2="624" y2="22" stroke={`url(#${rightGradId})`} strokeWidth="1" />

                    {/* Left twin olive leaves */}
                    <path
                        d="M 306 22 C 296 15, 282 14, 272 22 C 282 30, 296 29, 306 22 Z"
                        fill="var(--deco-gold, #c7b89e)"
                        fillOpacity="0.22"
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="1"
                    />
                    <line x1="274" y1="22" x2="302" y2="22" stroke="var(--deco-gold-strong, #8e7855)" strokeWidth="0.7" />
                    <path
                        d="M 294 18 C 288 10, 277 8, 269 12 C 275 18, 285 20, 294 18 Z"
                        fill="none"
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="0.9"
                    />

                    {/* Right twin olive leaves */}
                    <path
                        d="M 334 22 C 344 15, 358 14, 368 22 C 358 30, 344 29, 334 22 Z"
                        fill="var(--deco-gold, #c7b89e)"
                        fillOpacity="0.22"
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="1"
                    />
                    <line x1="338" y1="22" x2="366" y2="22" stroke="var(--deco-gold-strong, #8e7855)" strokeWidth="0.7" />
                    <path
                        d="M 346 18 C 352 10, 363 8, 371 12 C 365 18, 355 20, 346 18 Z"
                        fill="none"
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="0.9"
                    />

                    {/* Center diamond knot */}
                    <rect
                        x="315"
                        y="17"
                        width="10"
                        height="10"
                        transform="rotate(45 320 22)"
                        fill="var(--deco-bg, #faf7f2)"
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="1.15"
                    />
                    <circle cx="320" cy="22" r="1.9" fill="var(--deco-gold-strong, #8e7855)" />
                </g>
            )}

            {variant === "diamond" && (
                <g>
                    <line x1="16" y1="22" x2="274" y2="22" stroke={`url(#${leftGradId})`} strokeWidth="1" />
                    <line x1="366" y1="22" x2="624" y2="22" stroke={`url(#${rightGradId})`} strokeWidth="1" />
                    <DiamondCenter />
                </g>
            )}

            {variant === "scallop" && (
                <g>
                    <line x1="16" y1="22" x2="216" y2="22" stroke={`url(#${leftGradId})`} strokeWidth="1" />
                    <path
                        d={SCALLOP_CREST_PATH}
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="1.15"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <line x1="424" y1="22" x2="624" y2="22" stroke={`url(#${rightGradId})`} strokeWidth="1" />
                    <circle cx="206" cy="22" r="1.6" fill="var(--deco-gold, #c7b89e)" />
                    <circle cx="434" cy="22" r="1.6" fill="var(--deco-gold, #c7b89e)" />
                </g>
            )}
        </svg>
    );
}
