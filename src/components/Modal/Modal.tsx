"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import cn from "classnames";
import { useModalStore } from "@/store/modalStore";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { ModalHeader } from "./ModalHeader/ModalHeader";
import styles from "./Modal.module.scss";

interface IModalProps {
  children: ReactNode;
  /** If set, renders title + close on one line. Otherwise only absolute close. */
  title?: string;
  position?: "center" | "bottom" | "top";
  variant?: "default" | "small" | "wide";
}

export const Modal: React.FC<IModalProps> = ({
  children,
  title,
  position = "center",
  variant = "default",
}) => {
  const [mounted, setMounted] = useState(false);
  const isModalOpen = useModalStore((s) => s.isModalOpen);
  const closeModal = useModalStore((s) => s.closeModal);
  const closing = !isModalOpen;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || closing) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mounted, closing, closeModal]);

  if (!mounted) return null;

  const root = document.getElementById("modal-root");
  if (!root) return null;

  return createPortal(
    <div
      className={cn(
        styles.wrapper,
        styles[position],
        closing && styles.closing,
      )}
      role="presentation"
    >
      <div className={styles.overlay} onClick={closeModal} />
      <div
        className={cn(styles.content, styles[variant])}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {position === "bottom" && <div className={styles.handle} />}
        {title ? (
          <ModalHeader title={title} onClose={closeModal} />
        ) : (
          <button
            type="button"
            className={styles.close}
            onClick={closeModal}
            aria-label="Close"
          >
            <CloseIcon className={styles.closeIcon} />
          </button>
        )}
        <div className={styles.body}>{children}</div>
      </div>
    </div>,
    root,
  );
};
