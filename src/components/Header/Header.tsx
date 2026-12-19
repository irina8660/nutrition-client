"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import cn from "classnames";
import HeaderNavigation from "../HeaderItem/HeaderNavigation";
import HeaderControls from "../HeaderControls/HeaderControls";
import { ThemeSwitcher } from "../ThemeSwitcher/ThemeSwitcher";
import { MenuIcon } from "@/components/icons/MenuIcon";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { useUiStore } from "@/store/uiStore";
import { useAuthStore } from "@/store/authStore";
import { useIsBelow } from "@/hooks/useMediaQuery";
import s from "./Header.module.scss";

export default function Header() {
  const t = useTranslations("Header");
  const isMobile = useIsBelow("tabletS");
  const pathname = usePathname();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const isGamePage = pathname === "/tetris";
  const showMobileLogOut = isMobile && isLoggedIn === true && !isGamePage;
  const hideMobileMainBar = isMobile && isLoggedIn === true;
  const isSidebarOpen = useUiStore((state) => state.isSidebarOpen);
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile, setSidebarOpen]);

  useEffect(() => {
    if (!isSidebarOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSidebarOpen, setSidebarOpen]);

  const closeMenu = () => setSidebarOpen(false);

  const menuModal =
    mounted && isMobile && isSidebarOpen
      ? createPortal(
          <div className={s.menuModal} role="presentation">
            <button
              type="button"
              className={s.menuOverlay}
              aria-label={t("closeMenu")}
              onClick={closeMenu}
            />
            <div
              className={s.menuPanel}
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label={t("navigation")}
            >
              <button
                type="button"
                className={s.menuClose}
                onClick={closeMenu}
                aria-label={t("closeMenu")}
              >
                <CloseIcon className={s.menuCloseIcon} />
              </button>
              <HeaderNavigation variant="mobile" onNavigate={closeMenu} />
            </div>
          </div>,
          document.getElementById("modal-root") ?? document.body,
        )
      : null;

  return (
    <header className={s.headerWrapper}>
      <div className={s.topBar}>
        <button
          type="button"
          className={s.menuToggle}
          onClick={toggleSidebar}
          aria-expanded={isSidebarOpen}
          aria-controls="mobile-nav"
          aria-label={isSidebarOpen ? t("closeMenu") : t("openMenu")}
        >
          <MenuIcon className={s.menuToggleIcon} />
        </button>

        <Link
          href="/"
          className={cn(s.logo, s.logoMobile)}
          onClick={closeMenu}
        >
          {t("brand")}
        </Link>

        <div className={s.desktopNav}>
          <HeaderNavigation />
        </div>

        <div className={s.topBarEnd}>
          <ThemeSwitcher />
          {showMobileLogOut ? <HeaderControls /> : null}
        </div>
      </div>

      {hideMobileMainBar ? null : (
        <div className={s.mainBar}>
          <div className={s.mainBarSide} aria-hidden />
          <Link href="/" className={cn(s.logo, s.logoDesktop)}>
            {t("brand")}
          </Link>
          <div className={s.mainBarSide}>
            <HeaderControls />
          </div>
        </div>
      )}

      {menuModal}
    </header>
  );
}
