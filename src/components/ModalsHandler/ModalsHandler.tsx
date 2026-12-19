"use client";

import { useEffect, useState } from "react";
import { useModalStore } from "@/store/modalStore";
import { ModalTypes } from "@/types/modalTypes";
import { AuthModal } from "../Auth/AuthModal/AuthModal";

// Must match the modal exit-animation duration in Modal.module.scss.
const MODAL_EXIT_DURATION_MS = 500;

const isAuthModal = (type: ModalTypes | null) =>
  type === ModalTypes.logIn || type === ModalTypes.signUp;

export const ModalsHandler: React.FC = () => {
  const isOpened = useModalStore((s) => s.isModalOpen);
  const modalType = useModalStore((s) => s.modalType);

  const [renderedType, setRenderedType] = useState<ModalTypes | null>(
    modalType,
  );

  useEffect(() => {
    if (isOpened && modalType !== null) {
      setRenderedType(modalType);
      return;
    }

    if (renderedType !== null) {
      const timeoutId = setTimeout(() => {
        setRenderedType(null);
      }, MODAL_EXIT_DURATION_MS);

      return () => clearTimeout(timeoutId);
    }
  }, [isOpened, modalType, renderedType]);

  if (renderedType === null) return null;

  if (isAuthModal(renderedType)) {
    return <AuthModal modalType={renderedType} />;
  }

  return null;
};
