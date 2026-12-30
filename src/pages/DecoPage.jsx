import { useEffect, useState } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";

import {
    BotanicalSprig,
    CornerFrame,
    KeepsakeStamp,
    LaurelMedallion,
    MortarboardCrest,
    OrnamentalDivider,
    StarburstConstellation,
    WaxSealEmblem,
} from "../components/decorations";
import { Button } from "../components/Button";
import { House } from "../components/icons/House";
import { TransitionLink } from "../components/TransitionLink";
import { graduationConfig } from "../config/graduation";

const SURFACE_OPTIONS = [
    { id: "paper", label: "Giấy kem" },
    { id: "soft", label: "Giấy ngà" },
    { id: "ink", label: "Mực trầm" },
];

const MEDALLION_MODES = [
    { id: "year", label: "Năm 2027" },
    { id: "monogram", label: "Chữ lồng PTN" },
    { id: "open", label: "Khung trống" },
];

const LAYER_ITEMS = [
    { id: "corners", label: "Khung góc thiệp", note: "Bốn góc đối xứng" },
    { id: "medallion", label: "Vòng nguyệt quế", note: "Nền sau tên khách mời" },
    { id: "crest", label: "Huy hiệu mũ cử nhân", note: "Đầu thư mời" },
    { id: "divider", label: "Đường ngăn khắc vàng", note: "Dưới lời mở đầu" },
    { id: "sprigs", label: "Nhánh lá thảo mộc", note: "Hai biên giấy" },
    { id: "stars", label: "Chòm sao rải nền", note: "Ánh điểm nhẹ" },
    { id: "seal", label: "Con dấu sáp", note: "Góc dưới bên trái" },
    { id: "stamp", label: "Con tem kỷ niệm", note: "Góc trên bên phải" },
];

const DEFAULT_LAYERS = {
    corners: true,
    medallion: true,
    crest: true,
    divider: true,
    sprigs: true,
    stars: false,
    seal: true,
    stamp: false,
};

function getInitialMotionPreference() {
    if (typeof window === "undefined" || !window.matchMedia) {
        return true;
    }
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function DecoPage() {
    const [surface, setSurface] = useState("paper");
    const [medallionMode, setMedallionMode] = useState("year");
    const [motionEnabled, setMotionEnabled] = useState(getInitialMotionPreference);
    const [layers, setLayers] = useState(DEFAULT_LAYERS);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const previousTitle = document.title;
        document.title = "Bộ trang trí thiệp · Trọng Nguyên Tốt Nghiệp";
        return () => {
            document.title = previousTitle;
        };
    }, []);

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 12);
        }
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    function toggleLayer(id) {
        setLayers((prev) => ({ ...prev, [id]: !prev[id] }));
    }

    function resetLayers() {
        setLayers(DEFAULT_LAYERS);
    }

    return (
        <div
            data-deco-paused={motionEnabled ? "false" : "true"}
            className="min-h-[100svh] bg-paper text-ink"
        >
            {/* Compact single-line sticky navigation header */}
            <header
                className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-[200ms] ease-out ${
                    scrolled
                        ? "border-hairline bg-paper/92 backdrop-blur-md"
                        : "border-transparent bg-paper"
                }`}
            >
                <div className="mx-auto flex h-16 max-w-[74rem] items-center justify-start gap-4 px-5 sm:px-10 lg:px-12">
                    <nav aria-label="Điều hướng chính">
                        <AnimateIcon animateOnHover asChild>
                            <Button asChild variant="ghost" size="sm">
                                <TransitionLink to="/" transitionTypes={["nav-back"]}>
                                    <House size={15} strokeWidth={1.75} aria-hidden="true" />
                                    <span>Trang chủ</span>
                                </TransitionLink>
                            </Button>
                        </AnimateIcon>
                    </nav>
                </div>
            </header>

            <main className="mx-auto max-w-[74rem] px-5 pt-6 pb-20 sm:px-10 sm:pt-10 sm:pb-24 lg:px-12">
                {/* Direct editorial masthead and studio toolbar */}
                <section aria-labelledby="deco-page-title" className="border-b border-hairline pb-8 sm:pb-10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-[40rem]">
                            <h1
                                id="deco-page-title"
                                className="font-display m-0 text-[clamp(2.5rem,1.8rem+2.8vw,4rem)] leading-[1.05] font-normal tracking-[-0.02em] text-ink [text-wrap:balance]"
                            >
                                Bộ trang trí thiệp
                            </h1>
                            <p className="mt-3.5 mb-0 max-w-[58ch] text-[0.9375rem] leading-[1.6] text-ink-muted">
                                Các họa tiết khắc nét và con dấu đồng điệu với giấy kem, mực trầm và ánh vàng mờ của thiệp tốt nghiệp 2027.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                            <fieldset className="m-0 border-0 p-0">
                                <legend className="sr-only">Màu nền thử nghiệm</legend>
                                <div className="deco-segmented">
                                    {SURFACE_OPTIONS.map((option) => (
                                        <label key={option.id} className="deco-segmented-option">
                                            <input
                                                type="radio"
                                                name="deco-surface"
                                                value={option.id}
                                                checked={surface === option.id}
                                                onChange={() => setSurface(option.id)}
                                            />
                                            <span>{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <label className="deco-switch inline-flex min-h-10 cursor-pointer items-center gap-2.5 text-[0.8125rem] font-medium text-ink select-none">
                                <input
                                    type="checkbox"
                                    role="switch"
                                    checked={motionEnabled}
                                    onChange={(event) => setMotionEnabled(event.target.checked)}
                                    className="sr-only"
                                />
                                <span className="deco-switch-track" aria-hidden="true">
                                    <span className="deco-switch-thumb" />
                                </span>
                                <span>Chuyển động</span>
                            </label>
                        </div>
                    </div>
                </section>

                {/* Row 1: Asymmetric 7/5 split: LaurelMedallion + WaxSealEmblem */}
                <section
                    aria-label="Huy hiệu trung tâm"
                    className="grid grid-cols-1 gap-12 border-b border-hairline py-10 lg:grid-cols-12 lg:gap-10 lg:py-14"
                >
                    <article className="flex flex-col lg:col-span-7">
                        <div className="mb-4">
                            <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                Vòng nguyệt quế khắc nét
                            </h2>
                            <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                Đặt quanh lời mời hoặc cuối trang · LaurelMedallion
                            </p>
                        </div>

                        <div
                            data-deco-surface={surface}
                            className="deco-surface-stage flex flex-1 flex-col items-center justify-center gap-6 border border-hairline px-6 py-8 sm:py-10"
                        >
                            <LaurelMedallion
                                centerMode={medallionMode}
                                className="w-[min(100%,17rem)] sm:w-[19rem]"
                            />

                            <fieldset className="m-0 border-0 p-0">
                                <legend className="sr-only">Nội dung giữa vòng nguyệt quế</legend>
                                <div className="deco-segmented">
                                    {MEDALLION_MODES.map((mode) => (
                                        <label key={mode.id} className="deco-segmented-option">
                                            <input
                                                type="radio"
                                                name="medallion-mode"
                                                value={mode.id}
                                                checked={medallionMode === mode.id}
                                                onChange={() => setMedallionMode(mode.id)}
                                            />
                                            <span>{mode.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        </div>
                    </article>

                    <article className="flex flex-col lg:col-span-5">
                        <div className="mb-4">
                            <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                Con dấu sáp tốt nghiệp
                            </h2>
                            <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                Nhấn nhẹ góc thiệp hoặc chân thư · WaxSealEmblem
                            </p>
                        </div>

                        <div
                            data-deco-surface={surface}
                            className="deco-surface-stage flex flex-1 flex-wrap items-center justify-center gap-8 border border-hairline px-6 py-8 sm:gap-10 sm:py-10"
                        >
                            <figure className="m-0 flex flex-col items-center gap-3">
                                <WaxSealEmblem finish="gold" className="w-32 sm:w-36" />
                                <figcaption
                                    className="text-[0.8125rem] leading-[1.5]"
                                    style={{ color: "var(--deco-muted)" }}
                                >
                                    Vàng sâm panh
                                </figcaption>
                            </figure>
                            <figure className="m-0 flex flex-col items-center gap-3">
                                <WaxSealEmblem finish="ink" className="w-32 sm:w-36" />
                                <figcaption
                                    className="text-[0.8125rem] leading-[1.5]"
                                    style={{ color: "var(--deco-muted)" }}
                                >
                                    Mực trầm
                                </figcaption>
                            </figure>
                        </div>
                    </article>
                </section>

                {/* Row 2: Full-width horizontal stage: OrnamentalDivider */}
                <section
                    aria-labelledby="dividers-heading"
                    className="border-b border-hairline py-12 lg:py-16"
                >
                    <div className="mb-6">
                        <h2
                            id="dividers-heading"
                            className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink"
                        >
                            Đường ngăn trang khắc vàng
                        </h2>
                        <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                            Tách nhịp giữa lời mời và thông tin buổi lễ · OrnamentalDivider
                        </p>
                    </div>

                    <div
                        data-deco-surface={surface}
                        className="deco-surface-stage divide-y border border-hairline px-6 sm:px-12"
                        style={{ borderColor: "var(--deco-hairline)" }}
                    >
                        <figure
                            className="m-0 flex flex-col items-center gap-2 py-8 sm:py-10"
                            style={{ borderColor: "var(--deco-hairline)" }}
                        >
                            <OrnamentalDivider variant="laurel" className="max-w-[44rem]" />
                            <figcaption
                                className="text-[0.8125rem] leading-[1.5]"
                                style={{ color: "var(--deco-muted)" }}
                            >
                                Nhánh nguyệt quế
                            </figcaption>
                        </figure>

                        <figure
                            className="m-0 flex flex-col items-center gap-2 py-8 sm:py-10"
                            style={{ borderColor: "var(--deco-hairline)" }}
                        >
                            <OrnamentalDivider variant="diamond" className="max-w-[44rem]" />
                            <figcaption
                                className="text-[0.8125rem] leading-[1.5]"
                                style={{ color: "var(--deco-muted)" }}
                            >
                                Khóa kim cương kép
                            </figcaption>
                        </figure>

                        <figure
                            className="m-0 flex flex-col items-center gap-2 py-8 sm:py-10"
                            style={{ borderColor: "var(--deco-hairline)" }}
                        >
                            <OrnamentalDivider variant="scallop" className="max-w-[44rem]" />
                            <figcaption
                                className="text-[0.8125rem] leading-[1.5]"
                                style={{ color: "var(--deco-muted)" }}
                            >
                                Vòng cung sóng mảnh
                            </figcaption>
                        </figure>
                    </div>
                </section>

                {/* Row 3: Asymmetric 5/7 split: KeepsakeStamp & MortarboardCrest + CornerFrame */}
                <section
                    aria-label="Con tem, huy hiệu và khung góc"
                    className="grid grid-cols-1 gap-12 border-b border-hairline py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
                >
                    <div className="flex flex-col gap-10 lg:col-span-5">
                        <article>
                            <div className="mb-4">
                                <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                    Con tem kỷ niệm 2027
                                </h2>
                                <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                    Dấu bưu điện Thủ Đức ngày 09/01/2027 · KeepsakeStamp
                                </p>
                            </div>
                            <div
                                data-deco-surface={surface}
                                className="deco-surface-stage flex items-center justify-center border border-hairline px-6 py-8"
                            >
                                <KeepsakeStamp className="w-56 sm:w-60" />
                            </div>
                        </article>

                        <article className="border-t border-hairline pt-10">
                            <div className="mb-4">
                                <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                    Huy hiệu mũ cử nhân
                                </h2>
                                <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                    Biểu trưng nhỏ đặt trên đầu thiệp · MortarboardCrest
                                </p>
                            </div>
                            <div
                                data-deco-surface={surface}
                                className="deco-surface-stage flex items-center justify-center border border-hairline px-6 py-8"
                            >
                                <MortarboardCrest className="w-56 sm:w-64" />
                            </div>
                        </article>
                    </div>

                    <article className="flex flex-col lg:col-span-7">
                        <div className="mb-4">
                            <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                Góc khung thiệp cổ điển
                            </h2>
                            <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                Tự động co giãn theo tỷ lệ khổ giấy · CornerFrame
                            </p>
                        </div>

                        <div
                            data-deco-surface={surface}
                            className="deco-surface-stage relative flex min-h-[22rem] flex-1 items-center justify-center border border-hairline px-12 py-16 text-center sm:min-h-[28rem] sm:px-20"
                        >
                            <CornerFrame inset="inset-4 sm:inset-7" ornamentClassName="h-14 w-14 sm:h-20 sm:w-20" />
                            <div className="relative z-10 max-w-[24rem]">
                                <p
                                    className="font-display m-0 text-[1.375rem] leading-[1.35] font-normal"
                                    style={{ color: "var(--deco-ink)" }}
                                >
                                    {graduationConfig.graduateFullName}
                                </p>
                                <p
                                    className="mt-2 mb-0 text-[0.9375rem] leading-[1.6] tabular-nums"
                                    style={{ color: "var(--deco-muted)" }}
                                >
                                    Thứ Bảy, 09/01/2027 · Hội trường A
                                </p>
                                <p
                                    className="mt-1 mb-0 text-[0.8125rem] leading-[1.5]"
                                    style={{ color: "var(--deco-gold-text)" }}
                                >
                                    {graduationConfig.university}
                                </p>
                            </div>
                        </div>
                    </article>
                </section>

                {/* Row 4: Balanced 2-column botanical & celestial stage */}
                <section
                    aria-label="Họa tiết nền và viền"
                    className="grid grid-cols-1 gap-12 border-b border-hairline py-12 lg:grid-cols-2 lg:gap-10 lg:py-16"
                >
                    <article className="flex flex-col">
                        <div className="mb-4">
                            <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                Nhánh lá thảo mộc nổi
                            </h2>
                            <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                Đong đưa chậm hai bên lề · BotanicalSprig
                            </p>
                        </div>

                        <div
                            data-deco-surface={surface}
                            className="deco-surface-stage flex flex-1 items-center justify-center gap-10 border border-hairline px-6 py-8 sm:gap-16 sm:py-10"
                        >
                            <BotanicalSprig side="left" className="h-56 w-auto sm:h-64" />
                            <BotanicalSprig side="right" className="h-56 w-auto sm:h-64" />
                        </div>
                    </article>

                    <article className="flex flex-col">
                        <div className="mb-4">
                            <h2 className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink">
                                Chòm sao mảnh rải nền
                            </h2>
                            <p className="mt-1 mb-0 text-[0.8125rem] leading-[1.5] text-ink-muted">
                                Ánh nhấp nháy êm trên giấy mờ · StarburstConstellation
                            </p>
                        </div>

                        <div
                            data-deco-surface={surface}
                            className="deco-surface-stage flex flex-1 items-center justify-center border border-hairline px-6 py-8 sm:py-10"
                        >
                            <StarburstConstellation className="w-full max-w-[26rem]" />
                        </div>
                    </article>
                </section>

                {/* Interactive live composition workbench */}
                <section aria-labelledby="workbench-heading" className="pt-12 lg:pt-16">
                    <div className="mb-8 max-w-[44rem]">
                        <h2
                            id="workbench-heading"
                            className="font-display m-0 text-[1.375rem] leading-[1.25] font-normal tracking-[-0.01em] text-ink"
                        >
                            Thử phối trên thiệp thật
                        </h2>
                        <p className="mt-2 mb-0 max-w-[58ch] text-[0.9375rem] leading-[1.6] text-ink-muted">
                            Bật hoặc tắt từng lớp họa tiết để xem bố cục hoàn chỉnh trên khổ thiệp lễ tốt nghiệp trước khi đưa vào trang chính.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
                        {/* Left native checkbox control rail (no card cages) */}
                        <div className="lg:col-span-4">
                            <fieldset className="m-0 border-0 p-0">
                                <legend className="sr-only">Chọn các lớp trang trí hiển thị</legend>
                                <div className="divide-y divide-hairline border-t border-b border-hairline">
                                    {LAYER_ITEMS.map((item) => (
                                        <label
                                            key={item.id}
                                            className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-2.5 transition-colors duration-[160ms] ease-out hover:bg-paper-soft/45"
                                        >
                                            <span className="flex flex-col">
                                                <span className="text-[0.9375rem] leading-[1.35] font-medium text-ink">
                                                    {item.label}
                                                </span>
                                                <span className="text-[0.8125rem] leading-[1.4] text-ink-muted">
                                                    {item.note}
                                                </span>
                                            </span>
                                            <input
                                                type="checkbox"
                                                checked={layers[item.id]}
                                                onChange={() => toggleLayer(item.id)}
                                                className="h-4 w-4 shrink-0 cursor-pointer accent-ink"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <div className="mt-5">
                                <Button variant="secondary" size="sm" onClick={resetLayers}>
                                    Đặt lại gợi ý
                                </Button>
                            </div>
                        </div>

                        {/* Right live invitation sheet preview */}
                        <div className="lg:col-span-8">
                            <div
                                data-deco-surface={surface}
                                className="deco-surface-stage relative overflow-hidden border border-hairline px-7 py-16 text-center shadow-[0_24px_60px_-38px_rgba(46,43,39,0.28)] sm:px-14 sm:py-20"
                            >
                                {/* Layer: Corner frame */}
                                <CornerFrame
                                    inset="inset-3 sm:inset-5"
                                    ornamentClassName="h-10 w-10 sm:h-14 sm:w-14"
                                    className={`transition-opacity duration-[220ms] ease-out ${
                                        layers.corners ? "opacity-100" : "opacity-0"
                                    }`}
                                />

                                {/* Layer: Starburst constellation backdrop */}
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute top-8 left-1/2 w-[min(92%,28rem)] -translate-x-1/2 transition-opacity duration-[220ms] ease-out ${
                                        layers.stars ? "opacity-75" : "opacity-0"
                                    }`}
                                >
                                    <StarburstConstellation className="w-full" />
                                </div>

                                {/* Layer: Laurel medallion watermark */}
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute top-1/2 left-1/2 w-[min(86%,22rem)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-[220ms] ease-out ${
                                        layers.medallion ? "opacity-25" : "opacity-0"
                                    }`}
                                >
                                    <LaurelMedallion centerMode="open" className="w-full" />
                                </div>

                                {/* Layer: Botanical sprigs flanking left and right edges */}
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute top-1/2 left-1 hidden w-16 -translate-y-1/2 transition-opacity duration-[220ms] ease-out sm:block md:left-3 md:w-20 ${
                                        layers.sprigs ? "opacity-65" : "opacity-0"
                                    }`}
                                >
                                    <BotanicalSprig side="left" className="w-full" />
                                </div>
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute top-1/2 right-1 hidden w-16 -translate-y-1/2 transition-opacity duration-[220ms] ease-out sm:block md:right-3 md:w-20 ${
                                        layers.sprigs ? "opacity-65" : "opacity-0"
                                    }`}
                                >
                                    <BotanicalSprig side="right" className="w-full" />
                                </div>

                                {/* Layer: Keepsake stamp at upper-right corner */}
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute top-7 right-6 hidden w-24 rotate-6 transition-opacity duration-[220ms] ease-out sm:block md:top-9 md:right-10 md:w-28 ${
                                        layers.stamp ? "opacity-90" : "opacity-0"
                                    }`}
                                >
                                    <KeepsakeStamp className="w-full" />
                                </div>

                                {/* Layer: Wax seal at lower-left corner */}
                                <div
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute bottom-7 left-7 hidden w-16 transition-opacity duration-[220ms] ease-out sm:block md:bottom-9 md:left-11 md:w-20 ${
                                        layers.seal ? "opacity-100" : "opacity-0"
                                    }`}
                                >
                                    <WaxSealEmblem finish="gold" className="w-full" />
                                </div>

                                {/* Real invitation typography content */}
                                <div className="relative z-10 mx-auto max-w-[30rem]">
                                    <div
                                        aria-hidden="true"
                                        className={`mx-auto mb-3 flex justify-center transition-opacity duration-[220ms] ease-out ${
                                            layers.crest ? "opacity-100" : "opacity-0"
                                        }`}
                                    >
                                        <MortarboardCrest className="w-36 sm:w-44" />
                                    </div>

                                    <p
                                        className="font-display m-0 text-[1.375rem] leading-[1.3] font-normal tracking-[0.04em]"
                                        style={{ color: "var(--deco-gold-text)" }}
                                    >
                                        {graduationConfig.invitationTitle}
                                    </p>

                                    <p
                                        className="font-display mt-3 mb-0 text-[clamp(2rem,1.5rem+2.2vw,3rem)] leading-[1.15] font-normal [text-wrap:balance]"
                                        style={{ color: "var(--deco-ink)" }}
                                    >
                                        {graduationConfig.fallbackGuestName}
                                    </p>

                                    <div
                                        aria-hidden="true"
                                        className={`mx-auto my-5 w-full max-w-[19rem] transition-opacity duration-[220ms] ease-out ${
                                            layers.divider ? "opacity-100" : "opacity-0"
                                        }`}
                                    >
                                        <OrnamentalDivider variant="laurel" />
                                    </div>

                                    <p
                                        className="m-0 text-[0.9375rem] leading-[1.65]"
                                        style={{ color: "var(--deco-muted)" }}
                                    >
                                        {graduationConfig.invitationConnector}{" "}
                                        <span className="font-medium whitespace-nowrap" style={{ color: "var(--deco-ink)" }}>
                                            {graduationConfig.graduateFullName}
                                        </span>
                                    </p>

                                    <p
                                        className="mt-5 mb-0 text-[0.8125rem] leading-[1.6] tabular-nums"
                                        style={{ color: "var(--deco-gold-text)" }}
                                    >
                                        Thứ Bảy, 09/01/2027 · 16h - 17h · Hội trường A
                                    </p>

                                    {/* Mobile compact placement for seal & stamp so nothing collides */}
                                    {(layers.seal || layers.stamp) && (
                                        <div
                                            aria-hidden="true"
                                            className="mt-7 flex items-center justify-center gap-6 sm:hidden"
                                        >
                                            {layers.seal && <WaxSealEmblem finish="gold" className="w-16" />}
                                            {layers.stamp && <KeepsakeStamp className="w-24" />}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-hairline bg-paper-soft/45">
                <div className="mx-auto flex max-w-[74rem] flex-wrap items-center justify-between gap-4 px-5 py-7 sm:px-10 lg:px-12">
                    <p className="m-0 text-[0.8125rem] leading-[1.5] text-ink-muted tabular-nums">
                        {graduationConfig.footerNote}
                    </p>
                    <TransitionLink
                        to="/"
                        transitionTypes={["nav-back"]}
                        className="text-[0.8125rem] leading-[1.5] font-medium text-ink underline decoration-gold underline-offset-4 transition-colors duration-[180ms] ease-out hover:text-gold-ink hover:decoration-ink focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                        Trang chính
                    </TransitionLink>
                </div>
            </footer>
        </div>
    );
}

export default DecoPage;
