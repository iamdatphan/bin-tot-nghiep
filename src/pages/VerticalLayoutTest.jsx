import { useState } from "react";

import portraitImg from "../assets/bin.jpg";
import { ScallopRing } from "../components/ScallopRing";
import { graduationConfig } from "../config/graduation";
import "./vertical-test.css";

const VERTICAL_VARIANTS = [
    {
        id: "j",
        label: "J",
        title: "Cột dọc thẳng thoáng 2 / 0 / 2 / 6",
        desc: "Xếp thẳng một cột chính giữa (2 → ảnh → 2 → 6) với khoảng thở đều và rõ ràng.",
        tall: true,
    },
    {
        id: "k",
        label: "K",
        title: "Cột dọc lồng ghép 2 / 0 / 2 / 6",
        desc: "Trục dọc khổ lớn: số 2 trên chạm mép trên ảnh, số 2 dưới nép sau ảnh và nối xuống số 6.",
        tall: true,
    },
];

const HIERARCHY_VARIANTS = [
    {
        id: "g",
        label: "G",
        title: "20 / 26 Z-Pattern tinh chỉnh",
        desc: "Hàng trên ghép chặt 2 + ảnh thành cụm 20, khoảng nghỉ rõ, hàng dưới cụm 26 gọn sát.",
    },
    {
        id: "h",
        label: "H",
        title: "Bậc thang chéo 2 → 0 → 2 → 6",
        desc: "Trục chéo một chiều từ trên-trái xuống dưới-phải, số 2 dưới nép sau ảnh và nối số 6.",
    },
    {
        id: "i",
        label: "I",
        title: "Ngang tràn viền 2 [0] 2 6",
        desc: "Giữ nguyên thứ tự đọc trái→phải của desktop, mở rộng tối đa sát hai mép điện thoại.",
        bleed: true,
    },
];

const VARIANTS = [
    {
        id: "a",
        label: "A",
        title: "Lưới 2×2 cân đối",
        desc: "Hàng trên 2 [ảnh], hàng dưới 2 thẳng cột trái và 6 thẳng cột phải.",
    },
    {
        id: "b",
        label: "B",
        title: "Chân dung giữa & đường chéo",
        desc: "Ảnh lớn chính giữa, số 2 ở vai trái trên, cặp 26 lồng ghép ở góc phải dưới.",
    },
    {
        id: "c",
        label: "C",
        title: "Trục dọc chữ S",
        desc: "Số 2 đầu nằm trên bên trái, trượt qua chân dung xuống cặp 2–6 bên dưới.",
    },
    {
        id: "d",
        label: "D",
        title: "Chân dung lớn & 26 thẳng hàng",
        desc: "Ảnh nổi bật ở giữa, số 2 nhỏ trên trái, cặp 2 6 nằm ngang ngay ngắn bên dưới.",
    },
    {
        id: "e",
        label: "E",
        title: "Hai hàng 20 / 26 cổ điển",
        desc: "Hàng trên 2 [ảnh] lồng nhẹ, hàng dưới 2 6 căn giữa trên cùng đường chân chữ.",
    },
    {
        id: "f",
        label: "F",
        title: "Bìa tạp chí 4 góc",
        desc: "Các số 2, 2, 6 khổ lớn nằm nền ở 3 góc, tôn chân dung ở lớp trên cùng.",
    },
];

function ArtworkPreview({ variantId, bleed = false, tall = false }) {
    return (
        <>
            <p className="vt-script">{graduationConfig.scriptHeading}</p>

            <div className={`vt-stage-wrap${bleed ? " vt-stage-bleed" : ""}${tall ? " vt-stage-tall" : ""}`}>
                <div className={`vt-stage vt-variant-${variantId}`}>
                    <span className="vt-num vt-num-1" aria-hidden="true">
                        2
                    </span>
                    <div className="vt-scallop" aria-hidden="true">
                        <ScallopRing className="h-full w-full" />
                    </div>
                    <div className="vt-portrait">
                        <img
                            src={portraitImg}
                            alt={`Chân dung ${graduationConfig.graduateFullName}`}
                            width={2048}
                            height={2048}
                            className="hero-portrait-img"
                        />
                    </div>
                    <span className="vt-num vt-num-2" aria-hidden="true">
                        2
                    </span>
                    <span className="vt-num vt-num-6" aria-hidden="true">
                        6
                    </span>
                </div>
            </div>

            <div className="vt-bottom">
                <p className="vt-name">{graduationConfig.graduateFullName}</p>
                <p className="vt-uni">
                    <span className="block">{graduationConfig.universityLine1}</span>
                    <span className="block">{graduationConfig.universityLine2}</span>
                </p>
            </div>
        </>
    );
}

function VariantGrid({ items, onSelect }) {
    return (
        <div className="vt-grid">
            {items.map((variant) => (
                <article key={variant.id} className="vt-card">
                    <div className="vt-card-meta">
                        <div className="flex items-start gap-2.5">
                            <span className="vt-badge">{variant.label}</span>
                            <div>
                                <h3 className="vt-card-title">{variant.title}</h3>
                                <p className="vt-card-desc">{variant.desc}</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => onSelect(variant.id)}
                            className="vt-expand-btn"
                        >
                            Xem toàn màn hình
                        </button>
                    </div>

                    <div className="vt-phone">
                        <ArtworkPreview
                            variantId={variant.id}
                            bleed={variant.bleed}
                            tall={variant.tall}
                        />
                    </div>
                </article>
            ))}
        </div>
    );
}

export function VerticalLayoutTest() {
    const [fullscreenId, setFullscreenId] = useState(null);
    const allVariants = [...VERTICAL_VARIANTS, ...HIERARCHY_VARIANTS, ...VARIANTS];
    const activeVariant = allVariants.find((v) => v.id === fullscreenId);

    if (activeVariant) {
        return (
            <div className="vt-fullscreen-shell">
                <div className="vt-fullscreen-bar">
                    <button
                        type="button"
                        onClick={() => setFullscreenId(null)}
                        className="vt-fullscreen-pill"
                    >
                        ← Xem tất cả
                    </button>
                    <span className="vt-fullscreen-pill">
                        {activeVariant.label} · {activeVariant.title}
                    </span>
                </div>

                <div className="vt-fullscreen-inner">
                    <ArtworkPreview
                        variantId={activeVariant.id}
                        bleed={activeVariant.bleed}
                        tall={activeVariant.tall}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="vt-page">
            <header className="vt-header">
                <div>
                    <a href="/" className="vt-back-link">
                        ← Quay lại trang chính
                    </a>
                    <h1 className="vt-title">Thử nghiệm bố cục dọc 2026 (Mobile)</h1>
                    <p className="vt-subtitle">
                        Thêm 2 phương án cột dọc thẳng (J–K) ở trên cùng, bên dưới là G–I và các phương án cũ (A–F).
                    </p>
                </div>
            </header>

            <section aria-labelledby="vt-vertical-heading" className="vt-section">
                <h2 id="vt-vertical-heading" className="vt-section-heading">
                    Trục dọc thẳng 2 / 0 / 2 / 6 (J–K)
                </h2>
                <VariantGrid items={VERTICAL_VARIANTS} onSelect={setFullscreenId} />
            </section>

            <section aria-labelledby="vt-hierarchy-heading" className="vt-section vt-section-spaced">
                <h2 id="vt-hierarchy-heading" className="vt-section-heading">
                    Tối ưu thứ tự đọc 2 → 0 → 2 → 6 (G–I)
                </h2>
                <VariantGrid items={HIERARCHY_VARIANTS} onSelect={setFullscreenId} />
            </section>

            <section aria-labelledby="vt-previous-heading" className="vt-section vt-section-spaced">
                <h2 id="vt-previous-heading" className="vt-section-heading">
                    Các phương án trước (A–F)
                </h2>
                <VariantGrid items={VARIANTS} onSelect={setFullscreenId} />
            </section>
        </div>
    );
}
