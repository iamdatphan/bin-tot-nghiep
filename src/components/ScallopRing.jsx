function buildScallopPath({ cx = 200, cy = 200, radius = 186, amplitude = 7.5, lobes = 22, samples = 360 } = {}) {
    const points = [];
    for (let i = 0; i < samples; i += 1) {
        const theta = (i / samples) * Math.PI * 2;
        const r = radius + amplitude * Math.sin(lobes * theta);
        const x = cx + r * Math.cos(theta);
        const y = cy + r * Math.sin(theta);
        points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    return `${points.join(" ")} Z`;
}

const SCALLOP_PATH = buildScallopPath();

export function ScallopRing({ className = "" }) {
    return (
        <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={`scallop-spin ${className}`.trim()}>
            <path d={SCALLOP_PATH} stroke="#C7B89E" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
    );
}
