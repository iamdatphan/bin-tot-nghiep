function buildLaurelBranch(side = "left") {
    const sign = side === "left" ? -1 : 1;
    const cx = 180;
    const cy = 180;
    const stemRadius = 114;
    const leaves = [];
    const pairs = 9;

    for (let i = 0; i < pairs; i += 1) {
        const t = i / (pairs - 1);
        // Angles measured from 6 o'clock (90deg) upward toward 12 o'clock (-90deg)
        const angleDeg = 68 - t * 124;
        const rad = (angleDeg * Math.PI) / 180;
        const bx = cx + sign * stemRadius * Math.cos(rad);
        const by = cy + stemRadius * Math.sin(rad);

        // Tangent direction going upward along the branch
        const tanX = sign * Math.sin(rad);
        const tanY = -Math.cos(rad);
        const baseRot = (Math.atan2(tanY, tanX) * 180) / Math.PI;

        const scale = 0.78 + Math.sin(t * Math.PI) * 0.34;
        const length = 22 * scale;
        const width = 7.4 * scale;
        const spread = 34;

        leaves.push({
            id: `${side}-out-${i}`,
            x: bx,
            y: by,
            rot: baseRot + sign * -spread,
            length,
            width,
            filled: i % 2 === 0,
        });
        if (i < pairs - 1) {
            leaves.push({
                id: `${side}-in-${i}`,
                x: bx,
                y: by,
                rot: baseRot + sign * spread,
                length: length * 0.88,
                width: width * 0.88,
                filled: i % 2 === 1,
            });
        }
    }

    // Terminal crown leaf at top of arc
    const tipRad = (-64 * Math.PI) / 180;
    const tx = cx + sign * stemRadius * Math.cos(tipRad);
    const ty = cy + stemRadius * Math.sin(tipRad);
    const tipRot = (Math.atan2(-Math.cos(tipRad), sign * Math.sin(tipRad)) * 180) / Math.PI;
    leaves.push({
        id: `${side}-tip`,
        x: tx,
        y: ty,
        rot: tipRot,
        length: 19,
        width: 6.2,
        filled: true,
    });

    const startRad = (76 * Math.PI) / 180;
    const endRad = (-64 * Math.PI) / 180;
    const sx = cx + sign * stemRadius * Math.cos(startRad);
    const sy = cy + stemRadius * Math.sin(startRad);
    const ex = cx + sign * stemRadius * Math.cos(endRad);
    const ey = cy + stemRadius * Math.sin(endRad);
    const sweep = side === "left" ? 1 : 0;

    return {
        stemPath: `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${stemRadius} ${stemRadius} 0 0 ${sweep} ${ex.toFixed(2)} ${ey.toFixed(2)}`,
        leaves,
    };
}

const LEFT_BRANCH = buildLaurelBranch("left");
const RIGHT_BRANCH = buildLaurelBranch("right");

function buildOrbitalTicks() {
    const ticks = [];
    const count = 48;
    for (let i = 0; i < count; i += 1) {
        const theta = (i / count) * Math.PI * 2;
        const isMajor = i % 4 === 0;
        const r1 = isMajor ? 156 : 159;
        const r2 = isMajor ? 164 : 162;
        ticks.push({
            id: i,
            x1: 180 + r1 * Math.cos(theta),
            y1: 180 + r1 * Math.sin(theta),
            x2: 180 + r2 * Math.cos(theta),
            y2: 180 + r2 * Math.sin(theta),
            major: isMajor,
        });
    }
    return ticks;
}

const ORBITAL_TICKS = buildOrbitalTicks();

function LeafShape({ leaf }) {
    const { x, y, rot, length, width, filled } = leaf;
    const path = `M 0 0 C ${(length * 0.34).toFixed(2)} ${(-width).toFixed(2)}, ${(length * 0.72).toFixed(2)} ${(-width * 0.72).toFixed(2)}, ${length.toFixed(2)} 0 C ${(length * 0.72).toFixed(2)} ${(width * 0.72).toFixed(2)}, ${(length * 0.34).toFixed(2)} ${width.toFixed(2)}, 0 0 Z`;

    return (
        <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(2)})`}>
            <path
                d={path}
                fill={filled ? "var(--deco-gold, #c7b89e)" : "none"}
                fillOpacity={filled ? 0.24 : 0}
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1"
                strokeLinejoin="round"
            />
            <line
                x1="1.5"
                y1="0"
                x2={(length * 0.78).toFixed(2)}
                y2="0"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.65"
                strokeOpacity="0.65"
            />
        </g>
    );
}

export function LaurelMedallion({ centerMode = "year", year = "2027", monogram = "PTN", className = "" }) {
    return (
        <svg
            viewBox="0 0 360 360"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full h-auto ${className}`.trim()}
        >
            {/* Slowly rotating dotted & ticked outer orbital ring */}
            <g className="deco-orbit-slow">
                <circle
                    cx="180"
                    cy="180"
                    r="169"
                    stroke="var(--deco-hairline, #ddd3c2)"
                    strokeWidth="0.9"
                    strokeDasharray="1.5 6"
                />
                {ORBITAL_TICKS.map((tick) => (
                    <line
                        key={tick.id}
                        x1={tick.x1.toFixed(2)}
                        y1={tick.y1.toFixed(2)}
                        x2={tick.x2.toFixed(2)}
                        y2={tick.y2.toFixed(2)}
                        stroke="var(--deco-gold, #c7b89e)"
                        strokeWidth={tick.major ? "1.1" : "0.75"}
                        strokeLinecap="round"
                        strokeOpacity={tick.major ? 0.9 : 0.55}
                    />
                ))}
            </g>

            {/* Inner double hairline frame */}
            <circle cx="180" cy="180" r="86" stroke="var(--deco-gold, #c7b89e)" strokeWidth="1" />
            <circle
                cx="180"
                cy="180"
                r="79"
                stroke="var(--deco-hairline, #ddd3c2)"
                strokeWidth="0.85"
                strokeDasharray="2 3.5"
            />

            {/* Symmetrical laurel branches */}
            <path
                d={LEFT_BRANCH.stemPath}
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.15"
                strokeLinecap="round"
            />
            <path
                d={RIGHT_BRANCH.stemPath}
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.15"
                strokeLinecap="round"
            />
            {LEFT_BRANCH.leaves.map((leaf) => (
                <LeafShape key={leaf.id} leaf={leaf} />
            ))}
            {RIGHT_BRANCH.leaves.map((leaf) => (
                <LeafShape key={leaf.id} leaf={leaf} />
            ))}

            {/* 12 o'clock 4-point compass star */}
            <g transform="translate(180 62)" className="deco-twinkle">
                <path
                    d="M 0 -11 C 1.2 -2.4, 2.4 -1.2, 11 0 C 2.4 1.2, 1.2 2.4, 0 11 C -1.2 2.4, -2.4 1.2, -11 0 C -2.4 -1.2, -1.2 -2.4, 0 -11 Z"
                    fill="var(--deco-gold-strong, #8e7855)"
                    fillOpacity="0.85"
                />
            </g>
            <circle cx="152" cy="67" r="1.6" fill="var(--deco-gold, #c7b89e)" />
            <circle cx="208" cy="67" r="1.6" fill="var(--deco-gold, #c7b89e)" />

            {/* 6 o'clock crossed stem tie with tiny diamond knot */}
            <path
                d="M 152 292 C 166 286, 174 287, 180 296 C 186 287, 194 286, 208 292"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.1"
                strokeLinecap="round"
            />
            <path
                d="M 180 296 C 170 306, 162 310, 150 310"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1"
                strokeLinecap="round"
            />
            <path
                d="M 180 296 C 190 306, 198 310, 210 310"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1"
                strokeLinecap="round"
            />
            <rect
                x="176.5"
                y="292.5"
                width="7"
                height="7"
                transform="rotate(45 180 296)"
                fill="var(--deco-bg, #faf7f2)"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.1"
            />

            {/* Optional center treatment */}
            {centerMode === "year" && (
                <g>
                    <line x1="152" y1="152" x2="208" y2="152" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />
                    <text
                        x="180"
                        y="194"
                        textAnchor="middle"
                        fill="var(--deco-ink, #2e2b27)"
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "42px",
                            letterSpacing: "0.06em",
                            fontVariantNumeric: "lining-nums",
                        }}
                    >
                        {year}
                    </text>
                    <line x1="152" y1="208" x2="208" y2="208" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />
                </g>
            )}

            {centerMode === "monogram" && (
                <g>
                    <text
                        x="180"
                        y="186"
                        textAnchor="middle"
                        fill="var(--deco-ink, #2e2b27)"
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "38px",
                            letterSpacing: "0.14em",
                        }}
                    >
                        {monogram}
                    </text>
                    <line x1="146" y1="199" x2="214" y2="199" stroke="var(--deco-gold, #c7b89e)" strokeWidth="0.9" />
                    <text
                        x="180"
                        y="218"
                        textAnchor="middle"
                        fill="var(--deco-gold-text, #7a6648)"
                        style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "12px",
                            letterSpacing: "0.24em",
                        }}
                    >
                        {year}
                    </text>
                </g>
            )}

            {centerMode === "open" && (
                <g>
                    <circle
                        cx="180"
                        cy="180"
                        r="62"
                        stroke="var(--deco-hairline, #ddd3c2)"
                        strokeWidth="0.8"
                        strokeDasharray="1.5 4.5"
                    />
                    <path
                        d="M 180 174 L 185 180 L 180 186 L 175 180 Z"
                        fill="none"
                        stroke="var(--deco-gold, #c7b89e)"
                        strokeWidth="0.95"
                    />
                </g>
            )}
        </svg>
    );
}

export function LaurelBranch({ side = "left", className = "" }) {
    const isRight = side === "right";
    const branch = isRight ? RIGHT_BRANCH : LEFT_BRANCH;
    const viewBox = isRight ? "200 60 120 240" : "40 60 120 240";
    const hasExplicitHeight = /\bh-/.test(className);

    return (
        <svg
            viewBox={viewBox}
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full ${hasExplicitHeight ? "" : "h-auto"} ${className}`.trim()}
        >
            <path
                d={branch.stemPath}
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="1.15"
                strokeLinecap="round"
            />
            {branch.leaves.map((leaf) => (
                <LeafShape key={leaf.id} leaf={leaf} />
            ))}
        </svg>
    );
}
