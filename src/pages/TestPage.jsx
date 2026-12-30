import { useEffect } from "react";

import { Button } from "../components/Button";
import { SeparatorTest } from "../components/test/SeparatorTest";
import { TransitionLink } from "../components/TransitionLink";

export function TestPage() {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = "Sân chơi giới trẻ · Trọng Nguyên Tốt Nghiệp";
        return () => {
            document.title = previousTitle;
        };
    }, []);

    return (
        <div className="min-h-[100svh] bg-paper-soft/45 px-8 py-12 text-ink sm:px-12 sm:py-16 lg:px-16">
            <div className="mx-auto max-w-[68rem]">
                <header className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6">
                    <Button asChild variant="ghost" size="sm">
                        <TransitionLink to="/" transitionTypes={["nav-back"]}>
                            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                                <path
                                    d="M13 8H3m0 0l4-4M3 8l4 4"
                                    stroke="currentColor"
                                    strokeWidth="1.35"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span>Trang chính</span>
                        </TransitionLink>
                    </Button>
                    <h1 className="m-0 text-sm font-medium tracking-[0.04em] text-ink-muted">
                        Trang thử nghiệm · /test
                    </h1>
                </header>

                <main className="pb-12">
                    <SeparatorTest />
                </main>
            </div>
        </div>
    );
}
