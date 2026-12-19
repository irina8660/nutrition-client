"use client";

import cn from "classnames";
import { useTranslations } from "next-intl";
import { Modal } from "@/components/Modal/Modal";
import { ModalHeader } from "@/components/Modal/ModalHeader/ModalHeader";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { Button } from "@/components/Button/Button";
import { useIsBelow } from "@/hooks/useMediaQuery";
import { useModalStore } from "@/store/modalStore";
import { ModalTypes } from "@/types/modalTypes";
import { LogInForm } from "../LogInModal/LogInForm";
import { SignUpForm } from "../SignUpModal/SignUpForm";
import styles from "./AuthModal.module.scss";

type AuthModalProps = {
  modalType: ModalTypes;
};

export const AuthModal = ({ modalType }: AuthModalProps) => {
  const t = useTranslations("AuthPanel");
  const tLogIn = useTranslations("LogIn");
  const tSignUp = useTranslations("SignUp");
  const isMobile = useIsBelow("tabletS");
  const openModal = useModalStore((s) => s.openModal);
  const closeModal = useModalStore((s) => s.closeModal);

  const isSignUp = modalType === ModalTypes.signUp;
  const title = isSignUp ? tSignUp("title") : tLogIn("title");
  const goToLogIn = () => openModal(ModalTypes.logIn);
  const goToSignUp = () => openModal(ModalTypes.signUp);

  if (isMobile) {
    return (
      <Modal position="bottom" title={title}>
        {isSignUp ? (
          <SignUpForm showFooter onSwitch={goToLogIn} />
        ) : (
          <LogInForm showFooter onSwitch={goToSignUp} />
        )}
      </Modal>
    );
  }

  return (
    <Modal position="center" variant="wide">
      <div className={cn(styles.container, isSignUp && styles.rightActive)}>
        <button
          type="button"
          className={styles.close}
          onClick={closeModal}
          aria-label="Close"
        >
          <CloseIcon className={styles.closeIcon} />
        </button>

        <div className={cn(styles.form, styles.signIn)}>
          <ModalHeader title={tLogIn("title")} />
          <div className={styles.formBody}>
            <LogInForm showFooter={false} />
          </div>
        </div>

        <div className={cn(styles.form, styles.signUp)}>
          <ModalHeader title={tSignUp("title")} />
          <div className={styles.formBody}>
            <SignUpForm showFooter={false} />
          </div>
        </div>

        <div className={styles.overlayWrap}>
          <div className={styles.overlay}>
            <div className={cn(styles.overlayPanel, styles.overlayLeft)}>
              <h3 className={styles.overlayTitle}>{t("loginTitle")}</h3>
              <p className={styles.overlayText}>{t("loginText")}</p>
              <Button
                primary={false}
                className={styles.overlayButton}
                onClick={goToLogIn}
              >
                {t("loginCta")}
              </Button>
            </div>
            <div className={cn(styles.overlayPanel, styles.overlayRight)}>
              <h3 className={styles.overlayTitle}>{t("signUpTitle")}</h3>
              <p className={styles.overlayText}>{t("signUpText")}</p>
              <Button
                primary={false}
                className={styles.overlayButton}
                onClick={goToSignUp}
              >
                {t("signUpCta")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
