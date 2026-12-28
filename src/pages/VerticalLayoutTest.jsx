import { useState } from "react";

import portraitImg from "../assets/bin.jpg";
import { ScallopRing } from "../components/ScallopRing";
import { graduationConfig } from "../config/graduation";
import "./vertical-test.css";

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

function ArtworkPreview({ variantId }) {
    return (
        <>
            <p className="vt-script">{graduationConfig.scriptHeading}</p>

            <div className="vt-stage-wrap">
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

export function VerticalLayoutTest() {
    const [fullscreenId, setFullscreenId] = useState(null);
    const activeVariant = VARIANTS.find((v) => v.id === fullscreenId);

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
                    <ArtworkPreview variantId={activeVariant.id} />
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
                        Chọn phương án bạn thích nhất (A–F) để áp dụng cho màn hình điện thoại trên trang chính.
                    </p>
                </div>
            </header>

            <div className="vt-grid">
                {VARIANTS.map((variant) => (
                    <article key={variant.id} className="vt-card">
                        <div className="vt-card-meta">
                            <div className="flex items-start gap-2.5">
                                <span className="vt-badge">{variant.label}</span>
                                <div>
                                    <h2 className="vt-card-title">{variant.title}</h2>
                                    <p className="vt-card-desc">{variant.desc}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFullscreenId(variant.id)}
                                className="vt-expand-btn"
                            >
                                Xem toàn màn hình
                            </button>
                        </div>

                        <div className="vt-phone">
                            <ArtworkPreview variantId={variant.id} />
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
