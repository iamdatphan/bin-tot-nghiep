import { useState } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { ShimmeringText } from "@animate-ui/react/primitives/texts/shimmering";
import { Navigate, useNavigate } from "react-router";

import { Button } from "../components/Button";
import { BotanicalSprig } from "../components/decorations/BotanicalSprig";
import { CornerFrame, CornerOrnament } from "../components/decorations/CornerFiligree";
import { KeepsakeStamp } from "../components/decorations/KeepsakeStamp";
import { MortarboardCrest } from "../components/decorations/MortarboardCrest";
import { StarburstConstellation } from "../components/decorations/StarburstConstellation";
import { WaxSealEmblem } from "../components/decorations/WaxSealEmblem";
import { House } from "../components/icons/House";
import { TransitionLink } from "../components/TransitionLink";
import { useAdminSession } from "../hooks/useAdminSession";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { isSupabaseConfigured } from "../lib/supabase";
import { signInAdmin } from "../services/admin";

export function LoginPage() {
    const navigate = useNavigate();
    const { session, loading } = useAdminSession();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [signingIn, setSigningIn] = useState(false);
    const [authError, setAuthError] = useState("");

    usePageMetadata({
        title: "Đăng nhập · Trọng Nguyên Tốt Nghiệp",
        description: "Đăng nhập quản lý danh sách khách mời Lễ Tốt Nghiệp Phạm Trọng Nguyên — 2027.",
        robots: "noindex, nofollow, noarchive",
        url: "https://bintotnghiep.vercel.app/dang-nhap",
    });

    async function handleSignIn(event) {
        event.preventDefault();
        setAuthError("");
        setSigningIn(true);
        const { error } = await signInAdmin({ email, password });
        setSigningIn(false);

        if (error) {
            setAuthError(error.message);
            return;
        }
        setPassword("");
        setShowPassword(false);
        navigate("/admin", { replace: true });
    }

    if (!isSupabaseConfigured) {
        return (
            <div className="flex min-h-[100svh] flex-col items-center justify-center bg-paper px-6 py-12 text-center text-ink">
                <div className="w-full max-w-[26rem] rounded-2xl border border-hairline/85 bg-[#fffdf9]/72 p-8">
                    <h1 className="font-display m-0 text-[1.9rem] font-normal text-ink">Đăng nhập</h1>
                    <p className="mt-3 mb-6 text-sm leading-[1.65] text-ink-muted">
                        Chưa cấu hình <code>VITE_SUPABASE_URL</code> và <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>.
                    </p>
                    <Button asChild variant="ghost" size="sm">
                        <TransitionLink to="/" transitionTypes={["nav-back"]}>
                            Trang chủ
                        </TransitionLink>
                    </Button>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex min-h-[100svh] items-center justify-center bg-paper px-6 text-ink">
                <p className="m-0 text-sm text-ink-muted" role="status">
                    Đang kiểm tra phiên đăng nhập...
                </p>
            </div>
        );
    }

    if (session) {
        return <Navigate to="/admin" replace />;
    }

    return (
        <div className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-paper text-ink">
            <main className="relative flex flex-1 flex-col items-center justify-center px-5 py-10 sm:px-8">
                <div
                    className="pointer-events-none absolute top-1/2 left-1/2 z-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                    aria-hidden="true"
                >
                    <span className="h-[min(96vw,38rem)] w-[min(96vw,38rem)] rounded-full bg-[radial-gradient(circle,rgba(255,253,249,0.92)_0%,rgba(250,247,242,0.4)_48%,transparent_72%)]" />
                </div>

                {/* Page-level stationery framing & staggered celestial accents */}
                <CornerFrame
                    inset="inset-3 sm:inset-5 lg:inset-7"
                    ornamentClassName="h-10 w-10 sm:h-14 sm:w-14 lg:h-[4.5rem] lg:w-[4.5rem]"
                    className="z-0 opacity-60"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-12 right-6 z-0 hidden w-44 -scale-x-100 opacity-45 md:block lg:top-16 lg:right-14 lg:w-56"
                >
                    <StarburstConstellation className="w-full" />
                </div>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-20 left-6 z-0 hidden w-44 opacity-45 md:block lg:bottom-24 lg:left-14 lg:w-56"
                >
                    <StarburstConstellation className="w-full" />
                </div>

                <div className="relative z-10 w-full max-w-[26rem]">
                    <div className="mb-3 flex justify-start">
                        <AnimateIcon animateOnHover asChild>
                            <Button asChild variant="ghost" size="sm">
                                <TransitionLink to="/" transitionTypes={["nav-back"]}>
                                    <House size={15} strokeWidth={1.75} aria-hidden="true" />
                                    <span>Trang chủ</span>
                                </TransitionLink>
                            </Button>
                        </AnimateIcon>
                    </div>

                    <div className="relative">
                        {/* Opposite-direction flanking BotanicalSprigs */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 -left-24 z-0 hidden h-44 w-20 -translate-y-1/2 opacity-55 md:block lg:-left-28 lg:h-52 lg:w-24"
                        >
                            <BotanicalSprig side="left" className="h-full w-full" />
                        </div>
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 -right-24 z-0 hidden h-44 w-20 -translate-y-1/2 rotate-180 opacity-55 md:block lg:-right-28 lg:h-52 lg:w-24"
                        >
                            <BotanicalSprig side="right" className="h-full w-full" />
                        </div>

                        {/* Postal stamp (upper-right) & dark ink wax seal (lower-left) */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-9 -right-6 z-20 hidden w-24 rotate-[8deg] opacity-90 sm:block md:-top-10 md:-right-10 md:w-28"
                        >
                            <KeepsakeStamp className="w-full" />
                        </div>
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-7 -left-6 z-20 hidden w-16 -rotate-12 opacity-90 sm:block md:-bottom-8 md:-left-8 md:w-20"
                        >
                            <WaxSealEmblem finish="ink" className="w-full" />
                        </div>

                        <div className="relative z-10 w-full overflow-hidden rounded-2xl border border-hairline/85 bg-[#fffdf9]/68 px-7 py-9 shadow-[0_24px_60px_-42px_rgba(46,43,39,0.22)] backdrop-blur-[2px] sm:px-10 sm:py-11">
                            <CornerOrnament
                                position="top-left"
                                className="pointer-events-none absolute top-2.5 left-2.5 h-6 w-6 opacity-40"
                            />
                            <CornerOrnament
                                position="bottom-right"
                                className="pointer-events-none absolute right-2.5 bottom-2.5 h-6 w-6 opacity-40"
                            />

                            <MortarboardCrest className="mx-auto mb-3 w-28 opacity-80 sm:w-32" />

                            <div className="text-center">
                                <h1 className="font-display m-0 text-[clamp(1.9rem,1.5rem+1.1vw,2.35rem)] leading-[1.2] font-normal tracking-[0.02em] text-ink">
                                    Đăng nhập
                                </h1>
                                <p className="mt-1.5 mb-8 text-[0.88rem] text-ink-muted">Quản lý danh sách khách mời</p>
                            </div>

                            <form onSubmit={handleSignIn} className="flex flex-col gap-6">
                                <div>
                                    <label
                                        htmlFor="admin-email"
                                        className="mb-1 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                                    >
                                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                        <span>Email</span>
                                    </label>
                                    <input
                                        id="admin-email"
                                        name="email"
                                        type="email"
                                        autoComplete="username"
                                        spellCheck={false}
                                        enterKeyHint="next"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="stationery-input"
                                        placeholder="admin@datphan.net"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="admin-password"
                                        className="mb-1 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                                    >
                                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                                        <span>Mật khẩu</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            id="admin-password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            autoComplete="current-password"
                                            enterKeyHint="done"
                                            required
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="stationery-input pr-14"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            aria-pressed={showPassword}
                                            onClick={() => setShowPassword((current) => !current)}
                                            className="absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer rounded border-0 bg-transparent px-2 py-1 text-[0.8rem] text-gold-ink transition-colors duration-[160ms] ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                                        >
                                            {showPassword ? "Ẩn" : "Hiện"}
                                        </button>
                                    </div>
                                </div>

                                {authError && (
                                    <p role="alert" className="m-0 text-sm text-[#8f2d2d]">
                                        {authError}
                                    </p>
                                )}

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="md"
                                    disabled={signingIn}
                                    className="mt-2 w-full"
                                >
                                    {signingIn ? "Đang đăng nhập..." : "Đăng nhập"}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                <footer className="relative z-10 mt-7 text-[0.85rem] tracking-[0.06em] text-ink-muted/85">
                    Phát triển bởi{" "}
                    <a
                        href="https://datphan.net"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-ink-muted underline decoration-gold/80 underline-offset-4 transition-colors duration-[160ms] ease-out hover:text-ink hover:decoration-ink focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                        <ShimmeringText
                            text="datphan.net"
                            color="var(--color-ink-muted)"
                            shimmeringColor="#B59B72"
                            duration={2.4}
                            wave={false}
                        />
                    </a>{" "}
                    · 2027
                </footer>
            </main>
        </div>
    );
}

export default LoginPage;
