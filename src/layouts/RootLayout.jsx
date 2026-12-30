import { useLayoutEffect, useRef } from "react";
import { MotionConfig } from "motion/react";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import { Outlet, useLocation } from "react-router";

import { PageTransition } from "../components/animate-ui/components/PageTransition";

export function RootLayout() {
    const { pathname } = useLocation();
    const pageRef = useRef(null);
    const hasMountedRef = useRef(false);

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
        if (hasMountedRef.current) {
            pageRef.current?.focus({ preventScroll: true });
        } else {
            hasMountedRef.current = true;
        }
    }, [pathname]);

    return (
        <MotionConfig reducedMotion="user">
            <AnimateUIProvider reducedMotion="user" tempo={1.1}>
                <div className="paper-grain" aria-hidden="true" />
                <PageTransition ref={pageRef} effect="slide" tabIndex={-1} className="outline-none">
                    <Outlet />
                </PageTransition>
            </AnimateUIProvider>
        </MotionConfig>
    );
}
