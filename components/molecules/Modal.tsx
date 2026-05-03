"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

export function Modal({ open, onClose, title, children }: ModalProps) {
  const { t } = useI18n();
  // Cierra el modal al presionar la tecla Escape y bloquea el scroll del body.
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
    >
      {/* Overlay con desenfoque para dar profundidad. */}
      <button
        type="button"
        aria-label={t.modal.closeDialog}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
      />

      {/* Contenedor del modal. */}
      <div className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-surface shadow-2xl animate-scale-in">
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-border bg-surface/95 backdrop-blur px-6 py-4">
          <h3
            id="modal-title"
            className="text-lg font-semibold text-foreground"
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5 text-sm leading-relaxed text-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}
