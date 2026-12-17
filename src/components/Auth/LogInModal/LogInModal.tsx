"use client";

import { Modal } from "@/components/Modal/Modal";
import { useIsBelow } from "@/hooks/useMediaQuery";
import { LogInForm } from "./LogInForm";

export const LogInModal = () => {
  const isMobile = useIsBelow("tabletS");

  return (
    <Modal position={isMobile ? "bottom" : "center"}>
      <LogInForm />
    </Modal>
  );
};
