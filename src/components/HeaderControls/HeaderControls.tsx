"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useModalStore } from "@/store/modalStore";
import { Button } from "../Button/Button";
import { ModalTypes } from "@/types/modalTypes";
import styles from "./HeaderControls.module.scss";
import { useAuthStore } from "@/store/authStore";
import { instance } from "@/api/apiClient";
import { apiRoutes } from "@/api/apiRoutes";
import { PowerIcon } from "@/components/icons/PowerIcon";

export default function HeaderControls() {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const isLoggedIn = useAuthStore((store) => store.isLoggedIn);
  const isGamePage = pathname === "/tetris";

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
        <Button
          primary={false}
          onClick={handleLogIn}
          className={styles.logInBtn}
        >
          {t("logIn")}
        </Button>
        <div className={styles.divider} />
        <Button onClick={handleSignUp} className={styles.signInBtn}>
          {t("signUp")}
        </Button>
      </div>
    );
  };

  const userControls = () => {
    return (
      <div className={styles.userControls}>
        <p className={styles.greeting}>
          {t("hello")},{" "}
          <span className={styles.greetingName}>
            {user?.name ?? user?.email}
          </span>
          !
        </p>
        <Button
          primary={false}
          onClick={handleLogOut}
          aria-label={t("logOut")}
          className={styles.logOutBtn}
        >
          <span className={styles.logOutContent}>
            <PowerIcon className={styles.logOutIcon} />
            <span className={styles.logOutLabel}>{t("logOut")}</span>
          </span>
        </Button>
      </div>
    );
  };

  if (isLoggedIn && isGamePage) return null;

  return (
    <div className={styles.wrapper}>
      {isLoggedIn ? userControls() : authButtons()}
    </div>
  );
}
