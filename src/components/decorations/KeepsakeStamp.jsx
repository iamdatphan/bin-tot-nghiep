function buildPerforatedStampPath({
    x = 14,
    y = 14,
    width = 128,
    height = 160,
    holeRadius = 3.2,
    spacing = 10.6,
} = {}) {
    const parts = [];
    const topCount = Math.floor(width / spacing);
    const sideCount = Math.floor(height / spacing);
    const stepX = width / topCount;
    const stepY = height / sideCount;

    parts.push(`M ${x.toFixed(2)} ${y.toFixed(2)}`);

    // Top edge (left -> right)
    for (let i = 0; i < topCount; i += 1) {
        const cx = x + stepX * (i + 0.5);
        parts.push(`L ${(cx - holeRadius).toFixed(2)} ${y.toFixed(2)}`);
        parts.push(`A ${holeRadius} ${holeRadius} 0 0 0 ${(cx + holeRadius).toFixed(2)} ${y.toFixed(2)}`);
    }
    parts.push(`L ${(x + width).toFixed(2)} ${y.toFixed(2)}`);

    // Right edge (top -> bottom)
    for (let i = 0; i < sideCount; i += 1) {
        const cy = y + stepY * (i + 0.5);
        parts.push(`L ${(x + width).toFixed(2)} ${(cy - holeRadius).toFixed(2)}`);
        parts.push(
            `A ${holeRadius} ${holeRadius} 0 0 0 ${(x + width).toFixed(2)} ${(cy + holeRadius).toFixed(2)}`,
        );
    }
    parts.push(`L ${(x + width).toFixed(2)} ${(y + height).toFixed(2)}`);

    // Bottom edge (right -> left)
    for (let i = topCount - 1; i >= 0; i -= 1) {
        const cx = x + stepX * (i + 0.5);
        parts.push(`L ${(cx + holeRadius).toFixed(2)} ${(y + height).toFixed(2)}`);
        parts.push(
            `A ${holeRadius} ${holeRadius} 0 0 0 ${(cx - holeRadius).toFixed(2)} ${(y + height).toFixed(2)}`,
        );
    }
    parts.push(`L ${x.toFixed(2)} ${(y + height).toFixed(2)}`);

    // Left edge (bottom -> top)
    for (let i = sideCount - 1; i >= 0; i -= 1) {
        const cy = y + stepY * (i + 0.5);
        parts.push(`L ${x.toFixed(2)} ${(cy + holeRadius).toFixed(2)}`);
        parts.push(`A ${holeRadius} ${holeRadius} 0 0 0 ${x.toFixed(2)} ${(cy - holeRadius).toFixed(2)}`);
    }

    parts.push("Z");
    return parts.join(" ");
}

const STAMP_PATH = buildPerforatedStampPath();

export function KeepsakeStamp({ className = "" }) {
    return (
        <svg
            viewBox="0 0 220 190"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full h-auto ${className}`.trim()}
        >
            {/* Subtle paper shadow behind stamp */}
            <path d={STAMP_PATH} fill="#2e2b27" fillOpacity="0.08" transform="translate(2 3)" />

            {/* Perforated stamp card */}
            <path
                d={STAMP_PATH}
                fill="var(--deco-surface, #fffdf9)"
                stroke="var(--deco-gold, #c7b89e)"
                strokeWidth="1"
            />

            {/* Fine engraved inner border */}
            <rect
                x="24"
                y="24"
                width="108"
                height="140"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1"
            />
            <rect
                x="27.5"
                y="27.5"
                width="101"
                height="133"
                stroke="var(--deco-hairline, #ddd3c2)"
                strokeWidth="0.75"
                strokeDasharray="2 2.5"
            />

            {/* Top header label */}
            <text
                x="78"
                y="45"
                textAnchor="middle"
                fill="var(--deco-gold-text, #7a6648)"
                style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "8.2px",
                    fontWeight: 500,
                    letterSpacing: "0.2em",
                }}
            >
                TỐT NGHIỆP
            </text>
            <line
                x1="44"
                y1="52"
                x2="112"
                y2="52"
                stroke="var(--deco-hairline, #ddd3c2)"
                strokeWidth="0.8"
            />

            {/* Engraved mortarboard mark inside stamp */}
            <g transform="translate(78 79)" stroke="var(--deco-ink, #2e2b27)" strokeWidth="1.2" strokeLinejoin="round">
                <path d="M -22 0 L 0 -10.5 L 22 0 L 0 10.5 Z" fill="var(--deco-gold, #c7b89e)" fillOpacity="0.24" />
                <path d="M -12 4.8 L -12 12 C -6 16, 6 16, 12 12 L 12 4.8" strokeLinecap="round" />
                <path d="M 19 1.5 L 19 13" stroke="var(--deco-gold-strong, #8e7855)" strokeLinecap="round" />
                <circle cx="19" cy="14" r="1.4" fill="var(--deco-gold-strong, #8e7855)" stroke="none" />
            </g>

            {/* Stamp year */}
            <text
                x="78"
                y="129"
                textAnchor="middle"
                fill="var(--deco-ink, #2e2b27)"
                style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "30px",
                    letterSpacing: "0.06em",
                    fontVariantNumeric: "lining-nums",
                }}
            >
                2027
            </text>

            {/* Bottom institution mark */}
            <line
                x1="44"
                y1="138"
                x2="112"
                y2="138"
                stroke="var(--deco-gold, #c7b89e)"
                strokeWidth="0.85"
            />
            <text
                x="78"
                y="151"
                textAnchor="middle"
                fill="var(--deco-gold-text, #7a6648)"
                style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "7.8px",
                    fontWeight: 500,
                    letterSpacing: "0.24em",
                }}
            >
                HCMUTE
            </text>

            {/* Overlapping angled circular postmark cancellation */}
            <g transform="translate(154 114) rotate(-14)" opacity="0.62">
                <circle
                    cx="0"
                    cy="0"
                    r="42"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="1.2"
                />
                <circle
                    cx="0"
                    cy="0"
                    r="37"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="0.7"
                    strokeDasharray="2 2"
                />
                <line
                    x1="-34"
                    y1="-10"
                    x2="34"
                    y2="-10"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="0.8"
                />
                <line
                    x1="-34"
                    y1="10"
                    x2="34"
                    y2="10"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="0.8"
                />
                <text
                    x="0"
                    y="-17"
                    textAnchor="middle"
                    fill="var(--deco-gold-text, #7a6648)"
                    style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "6.8px",
                        fontWeight: 500,
                        letterSpacing: "0.18em",
                    }}
                >
                    THỦ ĐỨC
                </text>
                <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fill="var(--deco-gold-text, #7a6648)"
                    style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "8.2px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        fontVariantNumeric: "tabular-nums",
                    }}
                >
                    09 · 01 · 2027
                </text>
                <text
                    x="0"
                    y="23"
                    textAnchor="middle"
                    fill="var(--deco-gold-text, #7a6648)"
                    style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "6.4px",
                        fontWeight: 500,
                        letterSpacing: "0.16em",
                    }}
                >
                    TP. HCM
                </text>
                {/* Faint wavy cancellation lines extending right */}
                <path
                    d="M 42 -6 Q 48 -9, 54 -6 T 66 -6"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="0.75"
                />
                <path
                    d="M 43 0 Q 49 -3, 55 0 T 67 0"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="0.75"
                />
                <path
                    d="M 42 6 Q 48 3, 54 6 T 66 6"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="0.75"
                />
            </g>
        </svg>
    );
}
