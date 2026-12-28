import { MotionConfig } from "motion/react";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import { ScrollProgress, ScrollProgressProvider } from "@animate-ui/react/primitives/scroll-progress";

import { GraduationHero } from "./components/GraduationHero";
import { CeremonyDetails } from "./components/CeremonyDetails";
import { VerticalLayoutTest } from "./pages/VerticalLayoutTest";

export function App() {
    const isTestRoute =
        typeof window !== "undefined" &&
        window.location.pathname.replace(/\/+$/, "") === "/test";

    if (isTestRoute) {
        return (
            <MotionConfig reducedMotion="user">
                <AnimateUIProvider reducedMotion="user" tempo={1.1}>
                    <div className="paper-grain" aria-hidden="true" />
                    <main>
                        <VerticalLayoutTest />
                    </main>
                </AnimateUIProvider>
            </MotionConfig>
        );
    }

    return (
        <MotionConfig reducedMotion="user">
            <AnimateUIProvider reducedMotion="user" tempo={1.1}>
                <ScrollProgressProvider global>
                    <ScrollProgress mode="scaleX" className="scroll-progress-bar" aria-hidden="true" />
                    <div className="paper-grain" aria-hidden="true" />
                    <main>
                        <GraduationHero />
                        <CeremonyDetails />
                    </main>
                </ScrollProgressProvider>
            </AnimateUIProvider>
        </MotionConfig>
    );
}

export default App;
