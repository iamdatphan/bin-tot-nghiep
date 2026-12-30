const BASE_CLASS =
    "inline-flex items-center gap-1 rounded-full border border-hairline/85 bg-paper-soft/75 px-2.5 py-0.5 text-[0.82rem] leading-[1.4] text-ink no-underline tabular-nums";

const INTERACTIVE_CLASS =
    "transition-[border-color,color,background-color] duration-[160ms] ease-out hover:border-gold hover:text-gold-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export function Pill({ as, href, interactive, className = "", ...props }) {
    const Component = as ?? (href ? "a" : "span");
    const isInteractive = interactive ?? Boolean(href || props.onClick);

    return (
        <Component
            href={href}
            className={[BASE_CLASS, isInteractive ? INTERACTIVE_CLASS : "", className].filter(Boolean).join(" ")}
            {...props}
        />
    );
}
