import { AnimateIcon } from "@animate-ui/react/icons";
import { CopyButton, CopyButtonIcon, useCopyButton } from "@animate-ui/react/primitives/buttons/copy";

import { buildGuestInviteUrl } from "../../services/admin";
import { buttonClasses } from "../Button";
import { Copy } from "../icons/Copy";

const CHECK_ICON = (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
            d="M3.2 8.5l3 3 6.6-6.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

function CopyLinkText() {
    const { copied } = useCopyButton();
    return (
        <span className="inline-grid">
            <span aria-hidden={copied || undefined} className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>
                Copy link mời
            </span>
            <span aria-hidden={!copied || undefined} className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}>
                Đã copy
            </span>
        </span>
    );
}

export function GuestCopyLinkButton({ guest, onCopied, variant = "secondary", size = "xs", ...props }) {
    return (
        <AnimateIcon animateOnHover asChild {...props}>
            <CopyButton
                type="button"
                content={buildGuestInviteUrl(guest.code)}
                delay={2200}
                hoverScale={1.03}
                tapScale={0.97}
                onCopiedChange={(copied) => {
                    if (copied) {
                        onCopied(guest);
                    }
                }}
                className={buttonClasses({ variant, size })}
            >
                <CopyButtonIcon
                    className="inline-flex h-3.5 w-3.5 items-center justify-center"
                    icon={<Copy size={14} strokeWidth={1.75} aria-hidden="true" />}
                    copiedIcon={CHECK_ICON}
                />
                <CopyLinkText />
            </CopyButton>
        </AnimateIcon>
    );
}
