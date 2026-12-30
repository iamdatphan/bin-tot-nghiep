import { useState } from "react";

import { buildGuestInviteUrl, createGuest, sanitizeGuestCode, suggestGuestCode } from "../../services/admin";
import { Button } from "../Button";
import { CornerOrnament } from "../decorations/CornerFiligree";

export function AddGuestForm({ onGuestCreated }) {
    const [newName, setNewName] = useState("");
    const [newCode, setNewCode] = useState("");
    const [codeTouched, setCodeTouched] = useState(false);
    const [addingGuest, setAddingGuest] = useState(false);
    const [addError, setAddError] = useState("");

    function handleNewNameChange(event) {
        const value = event.target.value;
        setNewName(value);
        if (!codeTouched) {
            setNewCode(suggestGuestCode(value));
        }
        if (addError) {
            setAddError("");
        }
    }

    function handleNewCodeChange(event) {
        setCodeTouched(true);
        setNewCode(sanitizeGuestCode(event.target.value));
        if (addError) {
            setAddError("");
        }
    }

    function handleResetSuggestedCode() {
        setCodeTouched(false);
        setNewCode(suggestGuestCode(newName));
        if (addError) {
            setAddError("");
        }
    }

    async function handleAddGuest(event) {
        event.preventDefault();
        setAddError("");
        setAddingGuest(true);

        const { guest, error } = await createGuest({ name: newName, code: newCode });
        setAddingGuest(false);

        if (error) {
            setAddError(error.message);
            return;
        }

        setNewName("");
        setNewCode("");
        setCodeTouched(false);
        onGuestCreated(guest);
    }

    const previewCode = newCode || "ma-khach";
    const previewUrl = buildGuestInviteUrl(previewCode);
    const previewDisplayUrl = previewUrl.replace(/^https?:\/\//, "");

    return (
        <section
            aria-labelledby="add-guest-heading"
            className="relative overflow-hidden rounded-2xl border border-hairline/90 bg-[#fffdf9]/78 p-6 shadow-[0_22px_54px_-42px_rgba(46,43,39,0.22)] sm:p-8"
        >
            <CornerOrnament
                position="top-left"
                className="pointer-events-none absolute top-2 left-2 h-7 w-7 opacity-40"
            />
            <CornerOrnament
                position="bottom-right"
                className="pointer-events-none absolute right-2 bottom-2 h-7 w-7 opacity-40"
            />
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                <h2
                    id="add-guest-heading"
                    className="font-display m-0 text-[clamp(1.45rem,1.2rem+0.7vw,1.8rem)] leading-[1.2] font-normal tracking-[0.015em] text-ink"
                >
                    Thêm khách mời mới
                </h2>
                <p className="m-0 text-sm text-ink-muted">
                    <span className="text-gold-ink">Link mời:</span>{" "}
                    <span className="break-all text-ink tabular-nums">{previewDisplayUrl}</span>
                </p>
            </div>

            <form
                onSubmit={handleAddGuest}
                className="grid grid-cols-1 gap-5 sm:grid-cols-[1.45fr_1fr_auto] sm:items-end"
            >
                <div>
                    <label
                        htmlFor="new-guest-name"
                        className="mb-1 flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                    >
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                        <span>Tên khách mời</span>
                    </label>
                    <input
                        id="new-guest-name"
                        name="guestName"
                        type="text"
                        required
                        value={newName}
                        onChange={handleNewNameChange}
                        placeholder="VD: Ba Nhân, Mẹ Thảo"
                        className="stationery-input"
                    />
                </div>

                <div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                        <label
                            htmlFor="new-guest-code"
                            className="flex items-center gap-2 text-[0.72rem] font-medium tracking-[0.2em] text-gold-ink uppercase"
                        >
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                            <span>Mã khách mời</span>
                        </label>
                        {codeTouched && (
                            <button
                                type="button"
                                onClick={handleResetSuggestedCode}
                                className="cursor-pointer border-0 bg-transparent p-0 text-[0.8rem] text-gold-ink underline decoration-gold underline-offset-2 hover:text-ink"
                            >
                                Tự tạo
                            </button>
                        )}
                    </div>
                    <input
                        id="new-guest-code"
                        name="guestCode"
                        type="text"
                        required
                        spellCheck={false}
                        autoCapitalize="none"
                        value={newCode}
                        onChange={handleNewCodeChange}
                        placeholder="VD: bn, mt"
                        className="stationery-input"
                    />
                </div>

                <Button type="submit" variant="primary" size="md" disabled={addingGuest}>
                    {addingGuest ? "Đang thêm..." : "Thêm khách"}
                </Button>
            </form>

            {addError && (
                <p role="alert" className="mt-4 mb-0 text-sm text-[#8f2d2d]">
                    {addError}
                </p>
            )}
        </section>
    );
}
