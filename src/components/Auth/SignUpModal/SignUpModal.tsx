"use client";

import { Modal } from "@/components/Modal/Modal";
import { useIsBelow } from "@/hooks/useMediaQuery";
import { SignUpForm } from "./SignUpForm";

export const SignUpModal = () => {
  const isMobile = useIsBelow("tabletS");

  return (
    <Modal position={isMobile ? "bottom" : "center"}>
      <SignUpForm />
    </Modal>
  );
};
