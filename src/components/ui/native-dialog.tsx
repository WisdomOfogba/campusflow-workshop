"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type NativeDialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A native <dialog> opened with showModal() so Escape, focus trapping and the top layer
 * come from the browser. Closing via Escape is routed back through onClose.
 */
export function NativeDialog({ open, onClose, labelledBy, label, className, children }: NativeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Next keeps recently visited routes mounted but hidden; close the native dialog with them.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-label={label}
      className={cn("m-auto p-0 text-foreground", className)}
    >
      {children}
    </dialog>
  );
}
