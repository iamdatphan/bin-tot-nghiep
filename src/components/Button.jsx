import { Button as AnimateButton } from "@animate-ui/react/primitives/buttons/button";

const BASE_CLASS =
    "inline-flex cursor-pointer items-center justify-center whitespace-nowrap no-underline font-normal transition-[background-color,border-color,color,box-shadow,opacity] duration-[180ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-55";

const VARIANT_CLASSES = {
    primary:
        "border border-ink bg-ink text-paper shadow-[0_12px_28px_-16px_rgba(46,43,39,0.55)] hover:border-[#3d3933] hover:bg-[#3d3933] hover:shadow-[0_14px_30px_-16px_rgba(46,43,39,0.65)] aria-expanded:border-[#3d3933] aria-expanded:bg-[#3d3933]",
    secondary:
        "border border-hairline bg-[#fffdf9]/85 text-ink hover:border-gold hover:bg-paper-soft focus-visible:border-gold focus-visible:bg-paper-soft data-[copied]:border-gold data-[copied]:bg-paper-soft",
    ghost: "border border-hairline bg-transparent text-ink hover:border-gold hover:bg-paper-soft focus-visible:border-gold focus-visible:bg-paper-soft",
    danger: "border border-[#8f2d2d] bg-[#8f2d2d] text-paper hover:border-[#752222] hover:bg-[#752222]",
    "danger-outline":
        "border border-hairline bg-[#fffdf9]/85 text-[#8f2d2d] hover:border-[#8f2d2d]/55 hover:bg-paper-soft",
};

const SIZE_CLASSES = {
    md: "min-h-11 gap-2 rounded-full px-5 py-2 text-[0.84rem] tracking-[0.04em]",
    sm: "min-h-10 gap-1.5 rounded-full px-4 py-1.5 text-[0.82rem] tracking-[0.03em]",
    xs: "min-h-8 gap-1.5 rounded-full px-3 py-1 text-[0.8rem] tracking-[0.01em] shadow-none",
    "icon-sm": "h-10 w-10 shrink-0 rounded-full p-0 shadow-none",
    "icon-xs": "h-8 w-8 shrink-0 rounded-full p-0 shadow-none",
};

export function buttonClasses({ variant = "primary", size = "md", className = "" } = {}) {
    return [
        BASE_CLASS,
        VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
        className,
    ]
        .filter(Boolean)
        .join(" ");
}

export function Button({
    variant = "primary",
    size = "md",
    asChild = false,
    type = "button",
    hoverScale = 1.02,
    tapScale = 0.97,
    disabled = false,
    className = "",
    ...props
}) {
    const isDisabled = !asChild && disabled;

    return (
        <AnimateButton
            asChild={asChild}
            type={asChild ? undefined : type}
            disabled={asChild ? undefined : disabled}
            hoverScale={isDisabled ? 1 : hoverScale}
            tapScale={isDisabled ? 1 : tapScale}
            className={buttonClasses({ variant, size, className })}
            {...props}
        />
    );
}
