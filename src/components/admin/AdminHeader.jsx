import { AnimateIcon } from "@animate-ui/react/icons";

import { Button } from "../Button";
import { LaurelBranch } from "../decorations/LaurelMedallion";
import { House } from "../icons/House";
import { LogOut } from "../icons/LogOut";
import { TransitionLink } from "../TransitionLink";

export function AdminHeader({ email, onSignOut }) {
    return (
        <header className="flex flex-wrap items-center justify-between gap-4 pb-3">
            <div className="flex items-center">
                <AnimateIcon animateOnHover asChild>
                    <TransitionLink
                        to="/"
                        transitionTypes={["nav-back"]}
                        aria-label="Trang chủ"
                        title="Trang chủ"
                        className="mr-3 inline-flex -translate-y-[3px] items-center justify-center rounded-md text-gold-ink transition-colors duration-[160ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                        <House size={26} strokeWidth={1.6} aria-hidden="true" />
                    </TransitionLink>
                </AnimateIcon>
                <span className="mr-4 h-7 w-px -translate-y-[2px] bg-hairline" aria-hidden="true" />
                <h1 className="font-display m-0 text-[clamp(1.85rem,1.4rem+1.4vw,2.5rem)] leading-none font-normal tracking-[0.015em] text-ink">
                    Quản lý khách mời
                </h1>
            </div>

            <div className="flex w-full flex-wrap items-center justify-between gap-2.5 md:w-auto md:justify-end md:gap-3">
                {email && (
                    <span className="inline-flex min-w-0 max-w-full items-center gap-0.5 text-sm text-ink-muted">
                        <LaurelBranch side="left" className="h-8 w-4 shrink-0 opacity-80" />
                        <span className="truncate">{email}</span>
                        <LaurelBranch side="right" className="h-8 w-4 shrink-0 opacity-80" />
                    </span>
                )}
                <AnimateIcon animateOnHover asChild>
                    <Button variant="ghost" size="sm" onClick={onSignOut}>
                        <LogOut size={14} strokeWidth={1.75} aria-hidden="true" />
                        <span>Đăng xuất</span>
                    </Button>
                </AnimateIcon>
            </div>
        </header>
    );
}
