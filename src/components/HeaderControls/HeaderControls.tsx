"use client";

import { useTranslations } from "next-intl";
import { useModalStore } from "@/store/modalStore";
import { Button } from "../Button/Button";
import { ThemeSwitcher } from "../ThemeSwitcher/ThemeSwitcher";
import { ModalTypes } from "@/types/modalTypes";
import styles from "./HeaderControls.module.scss";
import { useAuthStore } from "@/store/authStore";
import { instance } from "@/api/apiClient";
import { apiRoutes } from "@/api/apiRoutes";
import { PowerIcon } from "@/components/icons/PowerIcon";

export default function HeaderControls() {
  const t = useTranslations("Header");
  const isLoggedIn = useAuthStore((store) => store.isLoggedIn);

  const user = useAuthStore((store) => store.userInfo);

  const handleLogIn = () => {
    useModalStore.getState().openModal(ModalTypes.logIn);
  };

  const handleSignUp = () => {
    useModalStore.getState().openModal(ModalTypes.signUp);
  };

  const handleLogOut = async () => {
    if (!isLoggedIn) return;
    try {
      await instance.post(apiRoutes.logOut);
      useAuthStore.getState().clear();
    } catch (error) {
      console.log(error);
    }
  };

  const authButtons = () => {
    return (
      <div className={styles.authButtons}>
        <Button primary={false} onClick={handleLogIn}>
          {t("logIn")}
        </Button>
        <Button onClick={handleSignUp}>{t("signUp")}</Button>
      </div>
    );
  };

  const userControls = () => {
    return (
      <div className={styles.userControls}>
        <p className={styles.greeting}>
          {t("hello")},{" "}
          <span className={styles.greetingName}>{user?.name ?? user?.email}</span>
          !
        </p>
        <Button primary={false} onClick={handleLogOut} aria-label={t("logOut")}>
          <span className={styles.logOutContent}>
            <PowerIcon className={styles.logOutIcon} />
            <span className={styles.logOutLabel}>{t("logOut")}</span>
          </span>
        </Button>
      </div>
    );
  };

  return (
    <div className={styles.wrapper}>
      <ThemeSwitcher />
      {isLoggedIn ? userControls() : authButtons()}
    </div>
  );
}
