const POSITION_TRANSFORMS = {
    "top-left": undefined,
    "top-right": "scale(-1, 1)",
    "bottom-left": "scale(1, -1)",
    "bottom-right": "scale(-1, -1)",
};

export function CornerOrnament({ position = "top-left", className = "" }) {
    const flip = POSITION_TRANSFORMS[position];

    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full h-auto ${className}`.trim()}
            style={flip ? { transform: flip } : undefined}
        >
            {/* Outer mitered hairline L-rule */}
            <path
                d="M 8 104 L 8 8 L 104 8"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.25"
                strokeLinecap="square"
            />
            {/* Inner stepped hairline L-rule with corner notch */}
            <path
                d="M 16 90 L 16 24 L 24 16 L 90 16"
                stroke="var(--deco-gold, #c7b89e)"
                strokeWidth="0.95"
                strokeLinecap="round"
            />
            {/* Tucked rotated diamond echoing CeremonyDetails */}
            <rect
                x="11"
                y="11"
                width="8"
                height="8"
                transform="rotate(45 15 15)"
                fill="var(--deco-bg, #faf7f2)"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.1"
            />
            {/* Delicate diagonal botanical scroll */}
            <path
                d="M 24 24 C 34 26, 40 34, 42 42 C 34 40, 26 34, 24 24 Z"
                fill="var(--deco-gold, #c7b89e)"
                fillOpacity="0.22"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.95"
                strokeLinejoin="round"
            />
            <path
                d="M 25 25 C 33 27, 45 30, 56 26"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.9"
                strokeLinecap="round"
            />
            <path
                d="M 25 25 C 27 33, 30 45, 26 56"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.9"
                strokeLinecap="round"
            />
            {/* Graduating dots along top edge */}
            <circle cx="97" cy="16" r="1.7" fill="var(--deco-gold-strong, #8e7855)" />
            <circle cx="105" cy="16" r="1.2" fill="var(--deco-gold, #c7b89e)" />
            <circle cx="111.5" cy="16" r="0.85" fill="var(--deco-gold, #c7b89e)" />
            {/* Graduating dots along left edge */}
            <circle cx="16" cy="97" r="1.7" fill="var(--deco-gold-strong, #8e7855)" />
            <circle cx="16" cy="105" r="1.2" fill="var(--deco-gold, #c7b89e)" />
            <circle cx="16" cy="111.5" r="0.85" fill="var(--deco-gold, #c7b89e)" />
        </svg>
    );
}

export function CornerFrame({
    className = "",
    inset = "inset-3 sm:inset-5",
    ornamentClassName = "h-11 w-11 sm:h-16 sm:w-16",
}) {
    return (
        <div aria-hidden="true" className={`pointer-events-none absolute ${inset} ${className}`.trim()}>
            <CornerOrnament position="top-left" className={`absolute top-0 left-0 ${ornamentClassName}`} />
            <CornerOrnament position="top-right" className={`absolute top-0 right-0 ${ornamentClassName}`} />
            <CornerOrnament position="bottom-left" className={`absolute bottom-0 left-0 ${ornamentClassName}`} />
            <CornerOrnament position="bottom-right" className={`absolute right-0 bottom-0 ${ornamentClassName}`} />
        </div>
    );
}
