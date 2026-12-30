import { Tooltip as BaseTooltip } from "@animate-ui/react/primitives/base-ui/tooltip";

export function TooltipProvider({ delay = 250, closeDelay = 0, ...props }) {
    return <BaseTooltip.Provider delay={delay} closeDelay={closeDelay} {...props} />;
}

export function Tooltip(props) {
    return <BaseTooltip.Root {...props} />;
}

export function TooltipTrigger(props) {
    return <BaseTooltip.Trigger {...props} />;
}

export function TooltipContent({ className = "", side = "top", sideOffset = 6, children, ...props }) {
    return (
        <BaseTooltip.Portal>
            <BaseTooltip.Positioner side={side} sideOffset={sideOffset} className="z-[70]">
                <BaseTooltip.Popup
                    className={[
                        "w-fit max-w-xs rounded-lg bg-ink px-2.5 py-1 text-[0.75rem] leading-snug tracking-[0.01em] text-paper shadow-[0_10px_24px_-12px_rgba(46,43,39,0.5)]",
                        className,
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    {...props}
                >
                    {children}
                    <BaseTooltip.Arrow className="size-2 rotate-45 rounded-[1.5px] bg-ink data-[side=top]:-bottom-1 data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1" />
                </BaseTooltip.Popup>
            </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
    );
}
