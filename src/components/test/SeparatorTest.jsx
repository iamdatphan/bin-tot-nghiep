import { graduationConfig } from "../../config/graduation";

const OPTIONS = [
    {
        id: "option-1",
        title: "Option 1 — One continuous 1px hairline + vertical dividers",
        gridClass:
            "grid grid-cols-1 divide-y divide-hairline border-t border-hairline pt-7 sm:grid-cols-3 sm:divide-x sm:divide-y-0",
        itemClass: "py-6 first:pt-0 last:pb-0 sm:px-8 sm:py-0 first:sm:pl-0 last:sm:pr-0",
        diamondLabel: false,
    },
    {
        id: "option-2",
        title: "Option 2 — Smooth 1px gold-to-transparent fade",
        gridClass: "grid grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-10",
        itemClass:
            "relative pt-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-gold/80 before:via-hairline before:to-transparent",
        diamondLabel: false,
    },
    {
        id: "option-3",
        title: "Option 3 — Plain 1px hairline + tiny gold diamond beside each label",
        gridClass: "grid grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-10",
        itemClass: "border-t border-hairline pt-6",
        diamondLabel: true,
    },
    {
        id: "option-4",
        title: "Option 4 — Vertical dividers only (no top horizontal lines)",
        gridClass: "grid grid-cols-1 divide-y divide-hairline sm:grid-cols-3 sm:divide-x sm:divide-y-0",
        itemClass: "py-6 first:pt-0 last:pb-0 sm:px-8 sm:py-1 first:sm:pl-0 last:sm:pr-0",
        diamondLabel: false,
    },
];

function CeremonyColumnContent({ item, diamondLabel }) {
    return (
        <>
            <p
                className={
                    diamondLabel
                        ? "mb-2.5 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                        : "mb-2.5 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                }
            >
                {diamondLabel && (
                    <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                )}
                <span>{item.label}</span>
            </p>
            <p className="m-0 text-[clamp(1.08rem,1.02rem+0.3vw,1.18rem)] leading-[1.45] font-medium tracking-[-0.01em] text-ink tabular-nums [text-wrap:balance]">
                {item.value}
            </p>
            <p className="mt-2 mb-0 text-[0.9rem] leading-[1.6] text-ink-muted/90 tabular-nums [text-wrap:pretty]">
                {item.note}
            </p>
            {item.link && (
                <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] tracking-[0.04em] text-ink underline decoration-gold underline-offset-4 transition-colors duration-[180ms] ease-out hover:text-ink-muted hover:decoration-ink focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink"
                >
                    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                            d="M8 14s4.5-4.1 4.5-7.5a4.5 4.5 0 10-9 0C3.5 9.9 8 14 8 14z"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinejoin="round"
                        />
                        <circle cx="8" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.25" />
                    </svg>
                    <span>{item.link.label}</span>
                </a>
            )}
        </>
    );
}

export function SeparatorTest() {
    return (
        <div className="flex flex-col gap-20">
            {OPTIONS.map((option) => (
                <section key={option.id} aria-labelledby={`${option.id}-title`}>
                    <h2 id={`${option.id}-title`} className="m-0 mb-8 text-sm font-medium text-gold-ink">
                        {option.title}
                    </h2>
                    <div className={option.gridClass}>
                        {graduationConfig.ceremonyDetails.map((item) => (
                            <div key={item.id} className={option.itemClass}>
                                <CeremonyColumnContent item={item} diamondLabel={option.diamondLabel} />
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
