import { useId } from "react";

function buildWaxRimPath({ cx = 100, cy = 100, baseRadius = 82, samples = 240 } = {}) {
    const points = [];
    for (let i = 0; i < samples; i += 1) {
        const theta = (i / samples) * Math.PI * 2;
        // Organic poured-wax silhouette using gentle multi-harmonic ripples
        const ripple =
            3.2 * Math.sin(7 * theta + 0.4) +
            2.1 * Math.cos(11 * theta - 0.8) +
            1.4 * Math.sin(17 * theta + 1.3);
        const r = baseRadius + ripple;
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    return `${points.join(" ")} Z`;
}

const WAX_RIM_PATH = buildWaxRimPath();

const FINISH_PALETTES = {
    gold: {
        outerHighlight: "#DFCFAF",
        outerMid: "#BFA780",
        outerEdge: "#8F764F",
        wellTop: "#AE956D",
        wellBottom: "#D1BE9B",
        stroke: "#6D5736",
        engraved: "#4A3A21",
        highlightLine: "#F5ECDA",
    },
    ink: {
        outerHighlight: "#4A453E",
        outerMid: "#2E2B27",
        outerEdge: "#1D1B18",
        wellTop: "#24211D",
        wellBottom: "#3D3832",
        stroke: "#C7B89E",
        engraved: "#F2E9D8",
        highlightLine: "#E2D2B4",
    },
};

export function WaxSealEmblem({
    finish = "gold",
    label = "2027",
    sublabel = "TỐT NGHIỆP",
    className = "",
}) {
    const uid = useId().replace(/:/g, "");
    const rimGradId = `${uid}-rim`;
    const wellGradId = `${uid}-well`;
    const palette = FINISH_PALETTES[finish] ?? FINISH_PALETTES.gold;

    return (
        <svg
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`deco-wax-seal max-w-full h-auto ${className}`.trim()}
        >
            <defs>
                <radialGradient id={rimGradId} cx="35%" cy="30%" r="72%">
                    <stop offset="0%" stopColor={palette.outerHighlight} />
                    <stop offset="58%" stopColor={palette.outerMid} />
                    <stop offset="100%" stopColor={palette.outerEdge} />
                </radialGradient>
                <linearGradient id={wellGradId} x1="20%" y1="15%" x2="80%" y2="85%">
                    <stop offset="0%" stopColor={palette.wellTop} />
                    <stop offset="100%" stopColor={palette.wellBottom} />
                </linearGradient>
            </defs>

            {/* Subtle grounded shadow ellipse */}
            <ellipse cx="102" cy="105" rx="80" ry="79" fill="#2e2b27" fillOpacity="0.14" />

            {/* Poured organic wax rim */}
            <path d={WAX_RIM_PATH} fill={`url(#${rimGradId})`} />

            {/* Soft rim specular ring */}
            <path
                d={WAX_RIM_PATH}
                fill="none"
                stroke={palette.highlightLine}
                strokeOpacity="0.32"
                strokeWidth="1.2"
                transform="translate(100 100) scale(0.955) translate(-100 -100)"
            />

            {/* Debossed inner seal well */}
            <circle
                cx="100"
                cy="100"
                r="62"
                fill={`url(#${wellGradId})`}
                stroke={palette.stroke}
                strokeOpacity="0.55"
                strokeWidth="1.4"
            />
            <circle
                cx="100"
                cy="100"
                r="55.5"
                stroke={palette.highlightLine}
                strokeOpacity="0.38"
                strokeWidth="0.9"
                strokeDasharray="2 3"
            />

            {/* Minimalist mortarboard icon at upper center */}
            <g transform="translate(100 72)" stroke={palette.engraved} strokeWidth="1.25" strokeLinejoin="round">
                <path d="M -18 0 L 0 -8.5 L 18 0 L 0 8.5 Z" fill={palette.engraved} fillOpacity="0.16" />
                <path d="M -10 3.8 L -10 9.5 C -5 12.8, 5 12.8, 10 9.5 L 10 3.8" strokeLinecap="round" />
                <path d="M 15 1.5 L 15 10.5" strokeLinecap="round" />
                <circle cx="15" cy="11.5" r="1.35" fill={palette.engraved} stroke="none" />
            </g>

            {/* Engraved year */}
            <text
                x="100"
                y="114"
                textAnchor="middle"
                fill={palette.engraved}
                style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "27px",
                    letterSpacing: "0.08em",
                    fontVariantNumeric: "lining-nums",
                }}
            >
                {label}
            </text>

            {/* Small hairline rule + sublabel */}
            <line
                x1="70"
                y1="122"
                x2="130"
                y2="122"
                stroke={palette.engraved}
                strokeOpacity="0.5"
                strokeWidth="0.85"
            />
            <text
                x="100"
                y="135"
                textAnchor="middle"
                fill={palette.engraved}
                style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "7.8px",
                    fontWeight: 500,
                    letterSpacing: "0.18em",
                }}
            >
                {sublabel}
            </text>
        </svg>
    );
}
