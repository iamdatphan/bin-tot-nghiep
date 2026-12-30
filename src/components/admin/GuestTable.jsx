import { useState } from "react";
import { AutoHeight } from "@animate-ui/react/primitives/effects/auto-height";

import { deleteGuest, updateGuest } from "../../services/admin";
import { MortarboardCrest } from "../decorations/MortarboardCrest";
import { TooltipProvider } from "../Tooltip";
import { GuestTableRow } from "./GuestTableRow";

export function GuestTable({
    guests,
    filteredGuests,
    guestsLoading,
    guestsError,
    filterStatus,
    searchQuery,
    onGuestUpdated,
    onGuestDeleted,
    onGuestsError,
    onAnnounce,
}) {
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editCode, setEditCode] = useState("");
    const [savingEdit, setSavingEdit] = useState(false);
    const [editError, setEditError] = useState("");
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    function startEdit(guest) {
        setConfirmDeleteId(null);
        setEditError("");
        setEditingId(guest.id);
        setEditName(guest.name ?? "");
        setEditCode(guest.code ?? "");
    }

    function cancelEdit() {
        setEditingId(null);
        setEditName("");
        setEditCode("");
        setEditError("");
    }

    async function handleSaveEdit(id) {
        setEditError("");
        setSavingEdit(true);
        const { guest, error } = await updateGuest(id, { name: editName, code: editCode });
        setSavingEdit(false);

        if (error) {
            setEditError(error.message);
            return;
        }

        onGuestUpdated(guest);
        setEditingId(null);
        setEditName("");
        setEditCode("");
        onAnnounce(`Đã cập nhật khách mời ${guest.name}.`);
    }

    function requestDelete(id) {
        cancelEdit();
        setConfirmDeleteId(id);
    }

    async function handleDeleteGuest(guest) {
        setDeletingId(guest.id);
        onGuestsError("");
        const { error } = await deleteGuest(guest.id);
        setDeletingId(null);

        if (error) {
            onGuestsError(error.message);
            return;
        }

        onGuestDeleted(guest.id);
        setConfirmDeleteId(null);
        onAnnounce(`Đã xóa khách mời ${guest.name}.`);
    }

    return (
        <>
            {guestsError && (
                <p role="alert" className="mb-4 text-sm text-[#8f2d2d]">
                    {guestsError}
                </p>
            )}

            {editError && (
                <p role="alert" className="mb-4 text-sm text-[#8f2d2d]">
                    {editError}
                </p>
            )}

            {/* Responsive guest table */}
            <TooltipProvider delay={250} closeDelay={0}>
                <AutoHeight
                    deps={[filteredGuests.length, guestsLoading, filterStatus, searchQuery, editingId, confirmDeleteId]}
                    className="rounded-2xl border border-hairline/90 bg-[#fffdf9]/82 shadow-[0_22px_54px_-44px_rgba(46,43,39,0.2)]"
                >
                    <div
                        tabIndex={0}
                        role="region"
                        aria-labelledby="guests-table-caption"
                        className="admin-table-wrapper"
                    >
                        <table className="admin-guests-table w-full border-collapse text-left text-sm">
                            <caption id="guests-table-caption" className="sr-only">
                                Danh sách khách mời
                            </caption>
                            <colgroup>
                                <col />
                                <col className="w-[7rem] lg:w-[8.5rem]" />
                                <col className="w-[15rem] lg:w-[16.5rem]" />
                                <col className="w-[15.5rem]" />
                            </colgroup>
                            <thead className="border-b border-hairline bg-paper-soft/70 text-[0.72rem] tracking-[0.16em] text-gold-ink uppercase">
                                <tr>
                                    <th scope="col" className="px-5 py-3.5 font-medium">
                                        Khách mời
                                    </th>
                                    <th scope="col" className="px-5 py-3.5 font-medium">
                                        Mã KM
                                    </th>
                                    <th scope="col" className="px-5 py-3.5 font-medium">
                                        Trạng thái
                                    </th>
                                    <th scope="col" className="px-5 py-3.5 text-right font-medium">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline/80">
                                {guestsLoading && guests.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-12 text-center text-ink-muted">
                                            Đang tải danh sách khách mời...
                                        </td>
                                    </tr>
                                ) : filteredGuests.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-12 text-center text-ink-muted">
                                            <MortarboardCrest className="mx-auto mb-3 w-28 opacity-65" />
                                            {guests.length === 0
                                                ? "Chưa có khách mời nào. Hãy thêm khách mời đầu tiên ở trên."
                                                : "Không tìm thấy khách mời phù hợp."}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredGuests.map((guest, index) => (
                                        <GuestTableRow
                                            key={guest.id}
                                            guest={guest}
                                            showSeparator={index < filteredGuests.length - 1}
                                            isEditing={editingId === guest.id}
                                            editName={editName}
                                            editCode={editCode}
                                            savingEdit={savingEdit}
                                            onEditNameChange={setEditName}
                                            onEditCodeChange={setEditCode}
                                            onStartEdit={startEdit}
                                            onSaveEdit={handleSaveEdit}
                                            onCancelEdit={cancelEdit}
                                            isConfirmingDelete={confirmDeleteId === guest.id}
                                            isDeleting={deletingId === guest.id}
                                            onRequestDelete={requestDelete}
                                            onConfirmDelete={handleDeleteGuest}
                                            onCancelDelete={() => setConfirmDeleteId(null)}
                                            onCopied={(item) => onAnnounce(`Đã copy link mời cho ${item.name}.`)}
                                        />
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </AutoHeight>
            </TooltipProvider>
        </>
    );
}
