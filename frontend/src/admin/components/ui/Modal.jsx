import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, description, children, size = "md" }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  const sizes = { sm: "max-w-md", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };

  return createPortal(
    <div className="fixed inset-0 z-[100] overflow-y-auto" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-ink-primary/35" onClick={onClose} aria-hidden="true" />
      <div className="flex min-h-full items-end justify-center p-0 sm:items-start sm:p-6">
        <div
          className={`relative flex w-full flex-col ${sizes[size]} max-h-[92dvh] rounded-t-card border border-outline-subtle bg-obsidian-card shadow-xl sm:max-h-[calc(100vh-3rem)] sm:rounded-card`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex shrink-0 items-start justify-between border-b border-outline-subtle px-gutter-lg py-gutter-md">
            <div className="min-w-0 pr-2">
              <h2 className="font-body text-body-lg font-bold text-ink-primary">{title}</h2>
              {description && (
                <p className="mt-0.5 font-body text-body-sm text-ink-secondary">{description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-1.5 text-ink-muted transition-colors hover:bg-obsidian-elevated hover:text-ink-primary"
            >
              <X size={20} />
            </button>
          </div>
          <div className="overflow-y-auto px-gutter-lg py-gutter-md">{children}</div>
        </div>
      </div>
    </div>,
    document.body
  );
}
