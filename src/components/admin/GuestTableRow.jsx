import { Fragment } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";

import { buildGuestInviteUrl, sanitizeGuestCode } from "../../services/admin";
import { Button } from "../Button";
import { OrnamentalDivider } from "../decorations/OrnamentalDivider";
import { Pencil } from "../icons/Pencil";
import { Trash2 } from "../icons/Trash2";
import { Pill } from "../Pill";
import { Tooltip, TooltipContent, TooltipTrigger } from "../Tooltip";
import { GuestCopyLinkButton } from "./GuestCopyLinkButton";

const INLINE_INPUT_CLASS = "stationery-input block h-8 min-h-8 py-0 text-sm";

function formatViewedAt(isoString) {
    if (!isoString) {
        return "";
    }
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) {
        return "";
    }
    return new Intl.DateTimeFormat("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(date);
}

export function GuestTableRow({
    guest,
    showSeparator,
    isEditing,
    editName,
    editCode,
    savingEdit,
    onEditNameChange,
    onEditCodeChange,
    onStartEdit,
    onSaveEdit,
    onCancelEdit,
    isConfirmingDelete,
    isDeleting,
    onRequestDelete,
    onConfirmDelete,
    onCancelDelete,
    onCopied,
}) {
    return (
        <Fragment>
            <tr className="transition-colors duration-[150ms] hover:bg-paper-soft/40">
                <th scope="row" className="px-5 py-4 text-[0.94rem] font-medium text-ink">
                    {isEditing ? (
                        <input
                            type="text"
                            aria-label="Sửa tên khách mời"
                            value={editName}
                            onChange={(e) => onEditNameChange(e.target.value)}
                            className={INLINE_INPUT_CLASS}
                        />
                    ) : (
                        <span className="flex min-h-8 items-center">{guest.name}</span>
                    )}
                </th>
                <td data-label="Mã KM" className="px-5 py-4 text-ink-muted tabular-nums">
                    {isEditing ? (
                        <input
                            type="text"
                            aria-label="Sửa mã khách mời"
                            spellCheck={false}
                            autoCapitalize="none"
                            value={editCode}
                            onChange={(e) => onEditCodeChange(sanitizeGuestCode(e.target.value))}
                            className={INLINE_INPUT_CLASS}
                        />
                    ) : (
                        <div className="flex min-h-8 items-center">
                            <Pill
                                href={`/?k=${encodeURIComponent(guest.code)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {guest.code}
                            </Pill>
                        </div>
                    )}
                </td>
                <td data-label="Trạng thái" className="px-5 py-4 text-ink-muted tabular-nums">
                    {guest.has_viewed ? (
                        <span className="inline-flex flex-wrap items-center justify-end gap-x-1.5 gap-y-0.5 whitespace-nowrap sm:justify-start">
                            <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5f7a5a]" aria-hidden="true" />
                                <span>Đã xem</span>
                            </span>
                            {guest.viewed_at && (
                                <>
                                    <span className="text-gold-ink/60" aria-hidden="true">
                                        ·
                                    </span>
                                    <span className="text-[0.78rem] text-ink-muted">
                                        {formatViewedAt(guest.viewed_at)}
                                    </span>
                                </>
                            )}
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 text-ink-muted">
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold/80" aria-hidden="true" />
                            <span>Chưa xem</span>
                        </span>
                    )}
                </td>
                <td data-label="Thao tác" className="px-5 py-4">
                    <div className="admin-row-actions flex min-h-8 flex-wrap items-center justify-end gap-1.5 sm:flex-nowrap">
                        {isEditing ? (
                            <>
                                <Button
                                    variant="primary"
                                    size="xs"
                                    disabled={savingEdit}
                                    onClick={() => onSaveEdit(guest.id)}
                                >
                                    {savingEdit ? "Đang lưu..." : "Lưu"}
                                </Button>
                                <Button variant="secondary" size="xs" disabled={savingEdit} onClick={onCancelEdit}>
                                    Hủy
                                </Button>
                            </>
                        ) : isConfirmingDelete ? (
                            <>
                                <Button
                                    variant="danger"
                                    size="xs"
                                    disabled={isDeleting}
                                    onClick={() => onConfirmDelete(guest)}
                                >
                                    {isDeleting ? "Đang xóa..." : "Xác nhận xóa"}
                                </Button>
                                <Button variant="secondary" size="xs" disabled={isDeleting} onClick={onCancelDelete}>
                                    Hủy
                                </Button>
                            </>
                        ) : (
                            <>
                                <Tooltip>
                                    <TooltipTrigger
                                        render={<GuestCopyLinkButton guest={guest} onCopied={onCopied} />}
                                    />
                                    <TooltipContent className="tabular-nums">
                                        {buildGuestInviteUrl(guest.code).replace(/^https?:\/\//, "")}
                                    </TooltipContent>
                                </Tooltip>
                                <Tooltip>
                                    <TooltipTrigger
                                        render={
                                            <AnimateIcon animateOnHover asChild>
                                                <Button
                                                    variant="secondary"
                                                    size="icon-xs"
                                                    aria-label={`Sửa ${guest.name}`}
                                                    onClick={() => onStartEdit(guest)}
                                                >
                                                    <Pencil size={14} strokeWidth={1.75} aria-hidden="true" />
                                                </Button>
                                            </AnimateIcon>
                                        }
                                    />
                                    <TooltipContent>Sửa</TooltipContent>
                                </Tooltip>
                                <Tooltip>
                                    <TooltipTrigger
                                        render={
                                            <AnimateIcon animateOnHover asChild>
                                                <Button
                                                    variant="danger-outline"
                                                    size="icon-xs"
                                                    aria-label={`Xóa ${guest.name}`}
                                                    onClick={() => onRequestDelete(guest.id)}
                                                >
                                                    <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
                                                </Button>
                                            </AnimateIcon>
                                        }
                                    />
                                    <TooltipContent>Xóa</TooltipContent>
                                </Tooltip>
                            </>
                        )}
                    </div>
                </td>
            </tr>
            {showSeparator && (
                <tr aria-hidden="true" className="admin-guest-separator">
                    <td colSpan={4}>
                        <div className="flex items-center justify-center">
                            <OrnamentalDivider variant="laurel" className="w-full opacity-85" />
                        </div>
                    </td>
                </tr>
            )}
        </Fragment>
    );
}
