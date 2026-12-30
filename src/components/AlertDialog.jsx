import { AlertDialog as BaseAlertDialog } from "@animate-ui/react/primitives/base-ui/alert-dialog";

export function AlertDialog(props) {
    return <BaseAlertDialog.Root {...props} />;
}

export function AlertDialogTrigger(props) {
    return <BaseAlertDialog.Trigger {...props} />;
}

export function AlertDialogClose(props) {
    return <BaseAlertDialog.Close {...props} />;
}

export function AlertDialogPopup({ className = "", from = "top", children, ...props }) {
    return (
        <BaseAlertDialog.Portal>
            <BaseAlertDialog.Backdrop className="fixed inset-0 z-[80] bg-ink/35 backdrop-blur-[2px]" />
            <BaseAlertDialog.Viewport className="fixed inset-0 z-[80] flex items-center justify-center p-4">
                <BaseAlertDialog.Popup
                    from={from}
                    className={[
                        "relative w-full max-w-[27rem] overflow-hidden rounded-2xl border border-hairline bg-[#fffdf9] p-6 text-ink shadow-[0_28px_72px_-32px_rgba(46,43,39,0.42)] sm:p-7",
                        className,
                    ]
                        .filter(Boolean)
                        .join(" ")}
                    {...props}
                >
                    {children}
                </BaseAlertDialog.Popup>
            </BaseAlertDialog.Viewport>
        </BaseAlertDialog.Portal>
    );
}

export function AlertDialogHeader({ className = "", ...props }) {
    return <div className={["flex flex-col gap-2", className].filter(Boolean).join(" ")} {...props} />;
}

export function AlertDialogFooter({ className = "", ...props }) {
    return (
        <div
            className={[
                "mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...props}
        />
    );
}

export function AlertDialogTitle({ className = "", ...props }) {
    return (
        <BaseAlertDialog.Title
            className={[
                "font-display m-0 text-[1.65rem] leading-[1.2] font-normal tracking-[0.015em] text-ink",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...props}
        />
    );
}

export function AlertDialogDescription({ className = "", ...props }) {
    return (
        <BaseAlertDialog.Description
            className={["m-0 text-sm leading-[1.65] text-ink-muted", className].filter(Boolean).join(" ")}
            {...props}
        />
    );
}
