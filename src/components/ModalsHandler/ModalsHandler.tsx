"use client";

import { useEffect, useState } from "react";
import { useModalStore } from "@/store/modalStore";
import { ModalTypes } from "@/types/modalTypes";
import { LogInModal } from "../Auth/LogInModal/LogInModal";
import { SignUpModal } from "../Auth/SignUpModal/SignUpModal";

// Must match the modal exit-animation duration in Modal.module.scss.
const MODAL_EXIT_DURATION_MS = 100;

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

  const handleRenderContent = () => {
    switch (renderedType) {
      case ModalTypes.logIn:
        return <LogInModal />;
      case ModalTypes.signUp:
        return <SignUpModal />;
      default:
        return null;
    }
  };

  return <>{renderedType !== null && handleRenderContent()}</>;
};
