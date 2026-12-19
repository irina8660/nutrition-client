"use client";

import { CloseIcon } from "@/components/icons/CloseIcon";
import styles from "./ModalHeader.module.scss";

type ModalHeaderProps = {
  title: string;
  onClose?: () => void;
  closeLabel?: string;
};

export const ModalHeader = ({
  title,
  onClose,
  closeLabel = "Close",
}: ModalHeaderProps) => {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      {onClose ? (
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label={closeLabel}
        >
          <CloseIcon className={styles.closeIcon} />
        </button>
      ) : null}
    </div>
  );
};
