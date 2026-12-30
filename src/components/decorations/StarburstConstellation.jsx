function StarFour({ cx, cy, r = 14, filled = true, delay = "0s" }) {
    const k = r * 0.16;
    const path = `M ${cx} ${cy - r} C ${cx + k} ${cy - k}, ${cx + k} ${cy - k}, ${cx + r} ${cy} C ${cx + k} ${cy + k}, ${cx + k} ${cy + k}, ${cx} ${cy + r} C ${cx - k} ${cy + k}, ${cx - k} ${cy + k}, ${cx - r} ${cy} C ${cx - k} ${cy - k}, ${cx - k} ${cy - k}, ${cx} ${cy - r} Z`;

    return (
        <path
            d={path}
            fill={filled ? "var(--deco-gold-strong, #8e7855)" : "none"}
            fillOpacity={filled ? 0.78 : 0}
            stroke="var(--deco-gold-strong, #8e7855)"
            strokeWidth={filled ? "0.4" : "1"}
            className="deco-twinkle"
            style={{ animationDelay: delay }}
        />
    );
}

const PINPOINTS = [
    { x: 48, y: 84, r: 1.4 },
    { x: 112, y: 46, r: 1.8 },
    { x: 162, y: 128, r: 1.2 },
    { x: 224, y: 72, r: 1.5 },
    { x: 266, y: 168, r: 1.3 },
    { x: 318, y: 54, r: 1.7 },
    { x: 374, y: 148, r: 1.4 },
    { x: 88, y: 174, r: 1.1 },
    { x: 196, y: 184, r: 1.5 },
    { x: 344, y: 96, r: 1.2 },
];

export function StarburstConstellation({ className = "" }) {
    return (
        <svg
            viewBox="0 0 420 220"
            fill="none"
            aria-hidden="true"
            focusable="false"
            className={`max-w-full h-auto ${className}`.trim()}
        >
            {/* Faint broken celestial orbital arcs */}
            <path
                d="M 38 150 A 210 155 0 0 1 384 96"
                stroke="var(--deco-hairline, #ddd3c2)"
                strokeWidth="0.9"
                strokeDasharray="3 7"
            />
            <path
                d="M 82 54 A 180 120 0 0 0 342 184"
                stroke="var(--deco-gold, #c7b89e)"
                strokeOpacity="0.5"
                strokeWidth="0.8"
                strokeDasharray="1.5 5.5"
            />

            {/* Delicate star connection hairlines */}
            <path
                d="M 76 116 L 146 66 L 236 118 L 310 78 L 368 122"
                stroke="var(--deco-gold, #c7b89e)"
                strokeOpacity="0.38"
                strokeWidth="0.7"
            />

            {/* Concave 4-point starbursts with gentle staggered twinkle */}
            <StarFour cx={146} cy={66} r={16} filled delay="0s" />
            <StarFour cx={236} cy={118} r={11} filled={false} delay="1.6s" />
            <StarFour cx={310} cy={78} r={18} filled delay="3.1s" />
            <StarFour cx={76} cy={116} r={9} filled delay="2.2s" />
            <StarFour cx={368} cy={122} r={8.5} filled={false} delay="0.9s" />

            {/* Tiny open diamonds */}
            <rect
                x="184"
                y="150"
                width="6"
                height="6"
                transform="rotate(45 187 153)"
                stroke="var(--deco-gold-strong, #8e7855)"
                strokeWidth="0.9"
            />
            <rect
                x="278"
                y="42"
                width="5"
                height="5"
                transform="rotate(45 280.5 44.5)"
                stroke="var(--deco-gold, #c7b89e)"
                strokeWidth="0.85"
            />

            {/* Scattered fine pinpoints */}
            {PINPOINTS.map((dot, idx) => (
                <circle
                    key={idx}
                    cx={dot.x}
                    cy={dot.y}
                    r={dot.r}
                    fill="var(--deco-gold-strong, #8e7855)"
                    fillOpacity={idx % 2 === 0 ? 0.65 : 0.4}
                />
            ))}
        </svg>
    );
}
