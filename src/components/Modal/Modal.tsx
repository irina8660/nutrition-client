"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import cn from "classnames";
import { useModalStore } from "@/store/modalStore";
import styles from "./Modal.module.scss";

interface IModalProps {
  children: ReactNode;
  position?: "center" | "bottom" | "top";
  variant?: "default" | "small";
}

export const Modal: React.FC<IModalProps> = ({
  children,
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
    >
      <div className={styles.overlay} onClick={closeModal} />
      <div className={cn(styles.content, styles[variant])}>
        <button
          type="button"
          className={styles.close}
          onClick={closeModal}
          aria-label="Close"
        >
          <span className={styles.closeIcon} aria-hidden />
        </button>
        {children}
      </div>
    </div>,
    root,
  );
};
