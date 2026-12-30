import { AnimateIcon } from "@animate-ui/react/icons";

import { Button } from "../Button";
import { RefreshCw } from "../icons/RefreshCw";
import { Search } from "../icons/Search";

const FILTER_OPTIONS = [
    { id: "all", label: "Tất cả" },
    { id: "viewed", label: "Đã xem" },
    { id: "unviewed", label: "Chưa xem" },
];

export function GuestFilterBar({
    searchQuery,
    onSearchChange,
    filterStatus,
    onFilterChange,
    guestsLoading,
    onRefresh,
}) {
    return (
        <div className="mt-9 mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
            <AnimateIcon animateOnHover animateOnTap asChild>
                <div className="group relative w-full md:max-w-[17.5rem] lg:max-w-[20rem]">
                    <span
                        className="pointer-events-none absolute inset-y-0 left-0.5 flex items-center text-gold-ink/80 transition-colors duration-[160ms] group-focus-within:text-ink"
                        aria-hidden="true"
                    >
                        <Search size={15} strokeWidth={1.75} />
                    </span>
                    <label htmlFor="guest-search" className="sr-only">
                        Tìm theo tên hoặc mã khách mời
                    </label>
                    <input
                        id="guest-search"
                        type="search"
                        enterKeyHint="search"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Tìm theo tên hoặc mã..."
                        className="stationery-input pl-6"
                    />
                </div>
            </AnimateIcon>

            <div className="flex flex-wrap items-center justify-between gap-2.5 md:shrink-0 md:flex-nowrap md:justify-end md:gap-3">
                <div
                    role="radiogroup"
                    aria-label="Lọc theo trạng thái xem"
                    className="inline-flex rounded-full border border-hairline bg-[#fffdf9]/85 p-0.5 shadow-[0_6px_18px_-14px_rgba(46,43,39,0.3)]"
                >
                    {FILTER_OPTIONS.map((option) => {
                        const selected = filterStatus === option.id;
                        return (
                            <button
                                key={option.id}
                                type="button"
                                role="radio"
                                aria-checked={selected}
                                onClick={() => onFilterChange(option.id)}
                                className={
                                    selected
                                        ? "min-h-9 cursor-pointer rounded-full border-0 bg-ink px-3.5 py-1 text-sm text-paper transition-[background-color,color] duration-[160ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                        : "min-h-9 cursor-pointer rounded-full border-0 bg-transparent px-3.5 py-1 text-sm text-ink-muted transition-[background-color,color] duration-[160ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                }
                            >
                                {option.label}
                            </button>
                        );
                    })}
                </div>

                <AnimateIcon animateOnHover animate={guestsLoading ? "rotate" : false} loop={guestsLoading} asChild>
                    <Button variant="secondary" size="sm" onClick={onRefresh} disabled={guestsLoading}>
                        <RefreshCw size={14} strokeWidth={1.75} aria-hidden="true" />
                        <span>{guestsLoading ? "Đang tải..." : "Làm mới"}</span>
                    </Button>
                </AnimateIcon>
            </div>
        </div>
    );
}
