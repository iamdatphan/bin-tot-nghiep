import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import { Outlet, useLocation } from "react-router";

export function RootLayout() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [pathname]);

    return (
        <MotionConfig reducedMotion="user">
            <AnimateUIProvider reducedMotion="user" tempo={1.1}>
                <div className="paper-grain" aria-hidden="true" />
                <Outlet />
            </AnimateUIProvider>
        </MotionConfig>
    );
}
