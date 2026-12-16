import { useEffect, type ReactNode } from "react";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fintech-modal-overlay" onClick={onClose}>
      <div
        className="fintech-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="fintech-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="fintech-modal-header">
          <h2 id="fintech-modal-title">{title}</h2>

          <button type="button" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <div className="fintech-modal-content">{children}</div>
      </div>
    </div>
  );
}
