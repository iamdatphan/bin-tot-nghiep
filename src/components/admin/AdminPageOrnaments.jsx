import { BotanicalSprig } from "../decorations/BotanicalSprig";
import { CornerFrame } from "../decorations/CornerFiligree";
import { StarburstConstellation } from "../decorations/StarburstConstellation";
import { WaxSealEmblem } from "../decorations/WaxSealEmblem";

export function AdminPageOrnaments() {
    return (
        <>
            {/* Subtle page-level stationery ornaments framing the admin folio */}
            <CornerFrame
                inset="inset-2.5 sm:inset-4 lg:inset-6"
                ornamentClassName="h-9 w-9 sm:h-12 sm:w-12 lg:h-16 lg:w-16"
                className="z-0 opacity-45"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-16 right-3 z-0 hidden w-36 -scale-x-100 opacity-40 xl:block 2xl:right-10 2xl:w-48"
            >
                <StarburstConstellation className="w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-56 left-3 z-0 hidden w-36 opacity-40 xl:block 2xl:left-10 2xl:w-48"
            >
                <StarburstConstellation className="w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed bottom-12 left-5 z-0 hidden h-40 w-[4.5rem] opacity-30 2xl:block"
            >
                <BotanicalSprig side="left" className="h-full w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed right-5 bottom-16 z-0 hidden h-36 w-16 rotate-180 opacity-28 2xl:block"
            >
                <BotanicalSprig side="right" className="h-full w-full" />
            </div>
            <div
                aria-hidden="true"
                className="pointer-events-none fixed top-[48%] right-4 z-0 hidden w-20 -translate-y-1/2 rotate-6 opacity-85 xl:block 2xl:right-12 2xl:w-24"
            >
                <WaxSealEmblem finish="ink" className="w-full" />
            </div>
        </>
    );
}
