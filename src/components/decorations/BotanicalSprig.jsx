const SPRIG_LEAVES = [
    { x: 64, y: 262, rot: -152, len: 38, w: 12, filled: true },
    { x: 68, y: 246, rot: -26, len: 34, w: 10.5, filled: false },
    { x: 75, y: 218, rot: -146, len: 42, w: 12.5, filled: false },
    { x: 77, y: 196, rot: -34, len: 38, w: 11.5, filled: true },
    { x: 72, y: 168, rot: -154, len: 38, w: 11.5, filled: true },
    { x: 67, y: 146, rot: -42, len: 34, w: 10, filled: false },
    { x: 58, y: 118, rot: -150, len: 32, w: 9.5, filled: false },
    { x: 57, y: 98, rot: -50, len: 29, w: 8.8, filled: true },
    { x: 56, y: 72, rot: -138, len: 24, w: 7.5, filled: true },
    { x: 61, y: 54, rot: -74, len: 20, w: 6.4, filled: false },
    // Terminal crown leaf
    { x: 63, y: 40, rot: -102, len: 22, w: 6.5, filled: true },
];

const SPRIG_BUDS = [
    { x: 50, y: 228, r: 2.3 },
    { x: 93, y: 175, r: 2.1 },
    { x: 46, y: 132, r: 2.0 },
    { x: 74, y: 83, r: 1.8 },
];

export function BotanicalSprig({ side = "left", className = "" }) {
    const hasExplicitHeight = /\bh-/.test(className);
    return (
        <svg
            viewBox="0 0 140 320"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full ${hasExplicitHeight ? "" : "h-auto"} ${className}`.trim()}
            style={side === "right" ? { transform: "scaleX(-1)" } : undefined}
        >
            <g className="deco-sway">
                {/* Graceful S-curved stem */}
                <path
                    d="M 60 304 C 66 266, 84 222, 74 176 C 65 136, 51 102, 63 40"
                    stroke="var(--deco-gold-strong, #8e7855)"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                />

                {/* Secondary delicate twigs to buds */}
                <path d="M 68 242 C 60 236, 55 232, 50 228" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />
                <path d="M 76 184 C 83 180, 88 178, 93 175" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />
                <path d="M 61 140 C 55 136, 50 134, 46 132" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />
                <path d="M 59 92 C 65 88, 70 86, 74 83" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />

                {SPRIG_BUDS.map((bud, idx) => (
                    <circle
                        key={idx}
                        cx={bud.x}
                        cy={bud.y}
                        r={bud.r}
                        fill="var(--deco-bg, #faf7f2)"
                        stroke="var(--deco-gold-strong, #8e7855)"
                        strokeWidth="1"
                    />
                ))}

                {/* Alternating engraved olive / eucalyptus leaves */}
                {SPRIG_LEAVES.map((leaf, idx) => {
                    const path = `M 0 0 C ${(leaf.len * 0.36).toFixed(2)} ${(-leaf.w).toFixed(2)}, ${(leaf.len * 0.72).toFixed(2)} ${(-leaf.w * 0.7).toFixed(2)}, ${leaf.len.toFixed(2)} 0 C ${(leaf.len * 0.72).toFixed(2)} ${(leaf.w * 0.7).toFixed(2)}, ${(leaf.len * 0.36).toFixed(2)} ${leaf.w.toFixed(2)}, 0 0 Z`;
                    return (
                        <g key={idx} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot})`}>
                            <path
                                d={path}
                                fill={leaf.filled ? "var(--deco-gold, #c7b89e)" : "var(--deco-bg, #faf7f2)"}
                                fillOpacity={leaf.filled ? 0.25 : 0.8}
                                stroke="var(--deco-gold-strong, #8e7855)"
                                strokeWidth="1.05"
                                strokeLinejoin="round"
                            />
                            <line
                                x1="2"
                                y1="0"
                                x2={(leaf.len * 0.78).toFixed(2)}
                                y2="0"
                                stroke="var(--deco-gold-strong, #8e7855)"
                                strokeWidth="0.7"
                                strokeOpacity="0.6"
                            />
                        </g>
                    );
                })}
            </g>
        </svg>
    );
}
