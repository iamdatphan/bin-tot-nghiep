import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number";

import { BotanicalSprig } from "../decorations/BotanicalSprig";
import { OrnamentalDivider } from "../decorations/OrnamentalDivider";

export function GuestSummaryLedger({ summary, hasLoadedGuests }) {
    const countKey = hasLoadedGuests ? "loaded" : "loading";

    return (
        <>
            {/* Horizontal OrnamentalDivider (Khóa kim cương kép) spanning full content width */}
            <div className="my-1 w-full opacity-90" aria-hidden="true">
                <OrnamentalDivider variant="diamond" fullWidth ornamentClassName="h-6 w-auto sm:h-7" />
            </div>

            {/* Editorial 3-column summary ledger */}
            <dl className="m-0 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-1.5 py-4 sm:gap-x-5 sm:py-5">
                <div className="flex flex-col justify-between">
                    <dt className="mb-1.5 flex items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.1em] text-gold-ink uppercase sm:gap-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                        <span>Khách mời</span>
                    </dt>
                    <dd className="font-display ledger-numeral m-0 text-[clamp(1.85rem,1.4rem+1.3vw,2.45rem)] leading-[1.1] text-ink lining-nums tabular-nums">
                        <CountingNumber
                            key={countKey}
                            fromNumber={Math.floor(summary.total / 2)}
                            number={summary.total}
                        />
                    </dd>
                </div>

                <div aria-hidden="true" className="flex items-center justify-center">
                    <BotanicalSprig side="left" className="h-12 w-5 opacity-75 sm:h-20 sm:w-9" />
                </div>

                <div className="flex flex-col justify-between">
                    <dt className="mb-1.5 flex items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.1em] text-gold-ink uppercase sm:gap-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5f7a5a]" aria-hidden="true" />
                        <span>Đã xem</span>
                    </dt>
                    <dd className="font-display ledger-numeral m-0 text-[clamp(1.85rem,1.4rem+1.3vw,2.45rem)] leading-[1.1] text-ink lining-nums tabular-nums">
                        <CountingNumber
                            key={countKey}
                            fromNumber={Math.floor(summary.viewed / 2)}
                            number={summary.viewed}
                        />
                    </dd>
                </div>

                <div aria-hidden="true" className="flex items-center justify-center">
                    <div className="shrink-0 rotate-180">
                        <BotanicalSprig side="right" className="h-12 w-5 opacity-75 sm:h-20 sm:w-9" />
                    </div>
                </div>

                <div className="flex flex-col justify-between">
                    <dt className="mb-1.5 flex items-center gap-1.5 text-[0.66rem] font-medium tracking-[0.1em] text-gold-ink uppercase sm:gap-2 sm:text-[0.7rem] sm:tracking-[0.18em]">
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                        <span>Tỉ lệ xem</span>
                    </dt>
                    <dd className="font-display ledger-numeral m-0 inline-flex items-baseline text-[clamp(1.85rem,1.4rem+1.3vw,2.45rem)] leading-[1.1] text-ink lining-nums tabular-nums">
                        <CountingNumber
                            key={countKey}
                            fromNumber={Math.floor(summary.viewedPercent / 2)}
                            number={summary.viewedPercent}
                        />
                        <span className="ml-0.5 text-[0.72em] text-ink-muted">%</span>
                    </dd>
                </div>
            </dl>

            {/* Bottom horizontal OrnamentalDivider (Khóa kim cương kép) spanning full content width */}
            <div className="mt-1 mb-7 w-full opacity-90" aria-hidden="true">
                <OrnamentalDivider variant="diamond" fullWidth ornamentClassName="h-6 w-auto sm:h-7" />
            </div>
        </>
    );
}
