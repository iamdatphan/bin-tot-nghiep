import { buildGuestInviteUrl } from "../../services/admin";
import {
    AlertDialog,
    AlertDialogClose,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogPopup,
    AlertDialogTitle,
} from "../AlertDialog";
import { Button } from "../Button";
import { GuestCopyLinkButton } from "./GuestCopyLinkButton";

export function GuestAddedDialog({ open, onOpenChange, guest, onCopied }) {
    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogPopup>
                {guest && (
                    <>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Đã thêm khách mời</AlertDialogTitle>
                            <AlertDialogDescription>
                                <strong className="font-medium text-ink">{guest.name}</strong> đã được lưu vào danh
                                sách.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <div className="mt-4 rounded-xl border border-hairline/90 bg-paper-soft/55 px-3.5 py-2.5">
                            <span className="block text-[0.68rem] font-medium tracking-[0.16em] text-gold-ink uppercase">
                                Link mời
                            </span>
                            <p className="mt-1 mb-0 break-all text-sm text-ink tabular-nums">
                                {buildGuestInviteUrl(guest.code).replace(/^https?:\/\//, "")}
                            </p>
                        </div>

                        <AlertDialogFooter>
                            <AlertDialogClose
                                render={
                                    <Button variant="secondary" size="sm">
                                        Đóng
                                    </Button>
                                }
                            />
                            <GuestCopyLinkButton
                                key={guest.id}
                                guest={guest}
                                variant="primary"
                                size="sm"
                                onCopied={onCopied}
                            />
                        </AlertDialogFooter>
                    </>
                )}
            </AlertDialogPopup>
        </AlertDialog>
    );
}
