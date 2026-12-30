function SprigWing({ flip = false }) {
    const leaves = [
        { x: 54, y: 58, rot: -148, len: 14, w: 4.5, fill: true },
        { x: 48, y: 54, rot: -120, len: 13, w: 4.2, fill: false },
        { x: 42, y: 51, rot: -162, len: 12.5, w: 4.0, fill: true },
        { x: 36, y: 47, rot: -128, len: 11.5, w: 3.8, fill: false },
        { x: 30, y: 44, rot: -168, len: 10.5, w: 3.4, fill: true },
    ];

    return (
        <g transform={flip ? "translate(220 0) scale(-1 1)" : undefined}>
            <path
                d="M 62 62 C 48 56, 38 49, 22 41"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.05"
                strokeLinecap="round"
            />
            {leaves.map((leaf, idx) => {
                const path = `M 0 0 C ${(leaf.len * 0.35).toFixed(2)} ${(-leaf.w).toFixed(2)}, ${(leaf.len * 0.72).toFixed(2)} ${(-leaf.w * 0.72).toFixed(2)}, ${leaf.len.toFixed(2)} 0 C ${(leaf.len * 0.72).toFixed(2)} ${(leaf.w * 0.72).toFixed(2)}, ${(leaf.len * 0.35).toFixed(2)} ${leaf.w.toFixed(2)}, 0 0 Z`;
                return (
                    <path
                        key={idx}
                        d={path}
                        transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot})`}
                        fill={leaf.fill ? "var(--deco-gold, #c7b89e)" : "none"}
                        fillOpacity={leaf.fill ? 0.28 : 0}
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="0.9"
                        strokeLinejoin="round"
                    />
                );
            })}
            <circle cx="15" cy="39" r="1.4" fill="var(--deco-gold, #c7b89e)" />
        </g>
    );
}

export function MortarboardCrest({ className = "" }) {
    return (
        <svg
            viewBox="0 0 220 96"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full h-auto ${className}`.trim()}
        >
            {/* Subtle flanking academic laurel sprigs */}
            <SprigWing />
            <SprigWing flip />

            {/* Delicate top sparkles */}
            <path
                d="M 110 10 C 110.8 14, 111.5 14.7, 115.5 15.5 C 111.5 16.3, 110.8 17, 110 21 C 109.2 17, 108.5 16.3, 104.5 15.5 C 108.5 14.7, 109.2 14, 110 10 Z"
                fill="var(--deco-gold-strong, #8e7855)"
                fillOpacity="0.82"
                className="deco-twinkle"
            />
            <circle cx="94" cy="20" r="1.1" fill="var(--deco-gold, #c7b89e)" />
            <circle cx="126" cy="20" r="1.1" fill="var(--deco-gold, #c7b89e)" />

            {/* Mortarboard crown base */}
            <path
                d="M 86 48 L 86 64 C 95 72, 125 72, 134 64 L 134 48"
                fill="var(--deco-gold, #c7b89e)"
                fillOpacity="0.16"
                stroke="var(--deco-ink, #2e2b27)"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Cap band hairline */}
            <path
                d="M 86 59 C 95 66.5, 125 66.5, 134 59"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.95"
                strokeLinecap="round"
            />

            {/* Perspective mortarboard diamond board */}
            <path
                d="M 65 42 L 110 25 L 155 42 L 110 57 Z"
                fill="var(--deco-bg, #faf7f2)"
                stroke="var(--deco-ink, #2e2b27)"
                strokeWidth="1.35"
                strokeLinejoin="round"
            />
            {/* Subtle engraved inner board contour */}
            <path
                d="M 76 42 L 110 29.2 L 144 42 L 110 52.8 Z"
                stroke="var(--deco-gold, #c7b89e)"
                strokeWidth="0.85"
                strokeLinejoin="round"
            />

            {/* Center button + silk tassel draped over right edge */}
            <circle cx="110" cy="41.5" r="2.1" fill="var(--deco-gold-strong, #8e7855)" />
            <path
                d="M 110 41.5 C 128 41.5, 144 43.5, 147.5 48 C 149.5 51, 149 58, 149 65"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.2"
                strokeLinecap="round"
            />
            {/* Tassel knot and fringe */}
            <circle cx="149" cy="65.5" r="2.2" fill="var(--deco-gold-strong, #8e7855)" />
            <path
                d="M 149 67.5 L 145.2 77 M 149 67.5 L 147.8 78 M 149 67.5 L 150.2 78 M 149 67.5 L 152.8 77"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.95"
                strokeLinecap="round"
            />

            {/* Baseline bookplate rule with center diamond */}
            <line x1="68" y1="81" x2="103" y2="81" stroke="var(--deco-hairline, #ddd3c2)" strokeWidth="0.9" />
            <rect
                x="107.2"
                y="78.2"
                width="5.6"
                height="5.6"
                transform="rotate(45 110 81)"
                fill="var(--deco-gold, #c7b89e)"
            />
            <line x1="117" y1="81" x2="152" y2="81" stroke="var(--deco-hairline, #ddd3c2)" strokeWidth="0.9" />
        </svg>
    );
}
